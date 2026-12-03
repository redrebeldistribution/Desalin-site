-- Desalin Academy — Supabase (free tier) schema for multi-device sync.
-- The server stores ONLY ciphertext and key-wrapping material. It never sees names, answers,
-- profiles or grades. Tables are closed to direct access (RLS on, no policies); clients use the
-- SECURITY DEFINER functions below, which check a verifier and lock a number for 15 minutes after
-- 5 wrong codes. Functions return {"ok":false,"error":...} instead of raising, so the failed-attempt
-- counter is never rolled back.
-- Run once in the Supabase SQL editor, then fill academy/config.js and set up the admin from the app.

create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

create table if not exists academy_students (
  num          text primary key,
  entry        jsonb not null,               -- registry entry: salts, wrapped keys, status (no names)
  pin_check    text,                         -- sha256(student verifier); before activation: sha256(setup-code verifier)
  parent_check text,                         -- sha256(parent-code verifier)
  fails        int  not null default 0,
  locked_until timestamptz,
  updated_at   timestamptz not null default now()
);
create table if not exists academy_blobs (
  num        text references academy_students(num) on delete cascade,
  k          text not null,                  -- 'v' learning record, 'id' identity, 'cap' screen captures
  box        jsonb not null,                 -- {iv, ct} AES-GCM ciphertext
  rev        int not null default 1,
  updated_at timestamptz not null default now(),
  primary key (num, k)
);
create table if not exists academy_admin (id int primary key default 1 check (id = 1), salt text not null, check_hash text not null);
-- one-time admin setup token (sha256 hex). Insert it by hand right after running this script, e.g.:
--   insert into academy_init_token(token_hash) values (encode(extensions.digest('<your token>', 'sha256'), 'hex'));
create table if not exists academy_init_token (token_hash text primary key);

alter table academy_blobs drop constraint if exists academy_blobs_k_check;
alter table academy_blobs add constraint academy_blobs_k_check check (k in ('v','id','cap'));

alter table academy_students enable row level security;
alter table academy_blobs    enable row level security;
alter table academy_admin    enable row level security;
alter table academy_init_token enable row level security;

create or replace function _academy_h(t text) returns text language sql immutable set search_path = public, extensions
  as $$ select encode(extensions.digest(t, 'sha256'), 'hex') $$;

-- public: salts needed to compute a verifier on the device (never wrapped keys or verifiers)
create or replace function academy_salts(p_num text) returns jsonb
language sql security definer set search_path = public, extensions as $$
  select jsonb_build_object('status', entry->>'status', 'setup', entry->'setup'->>'salt',
    'student', entry->'pin'->>'salt', 'parent', entry->'parent'->>'salt', 'reset', entry->'reset'->>'salt')
  from academy_students where num = upper(p_num);
$$;

-- role: 'student' (or 'setup' before activation, same column) | 'parent'
create or replace function _academy_check(p_num text, p_role text, p_verifier text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare s academy_students; ok boolean;
begin
  select * into s from academy_students where num = upper(p_num) for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'unknown number'); end if;
  if s.locked_until is not null and s.locked_until > now() then return jsonb_build_object('ok', false, 'error', 'locked: too many wrong codes, try again in 15 minutes'); end if;
  ok := _academy_h(p_verifier) = case when p_role = 'parent' then s.parent_check else s.pin_check end;
  if not ok then
    update academy_students set fails = fails + 1,
      locked_until = case when fails + 1 >= 5 then now() + interval '15 minutes' else null end where num = s.num;
    return jsonb_build_object('ok', false, 'error', 'wrong code');
  end if;
  update academy_students set fails = 0, locked_until = null where num = s.num;
  return jsonb_build_object('ok', true, 'num', s.num);
end $$;

create or replace function academy_pull(p_num text, p_role text, p_verifier text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare c jsonb;
begin
  c := _academy_check(p_num, p_role, p_verifier); if not (c->>'ok')::boolean then return c; end if;
  return jsonb_build_object('ok', true, 'entry', (select entry from academy_students where num = c->>'num'),
    'blobs', (select coalesce(jsonb_object_agg(k, jsonb_build_object('box', box, 'rev', rev)), '{}'::jsonb) from academy_blobs where num = c->>'num'));
end $$;

-- optimistic concurrency: p_rev must equal the server's current rev (0 for a new blob)
create or replace function academy_push(p_num text, p_role text, p_verifier text, p_k text, p_box jsonb, p_rev int) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare c jsonb; cur int;
begin
  c := _academy_check(p_num, p_role, p_verifier); if not (c->>'ok')::boolean then return c; end if;
  if p_k not in ('v','id','cap') then return jsonb_build_object('ok', false, 'error', 'bad key'); end if;
  select rev into cur from academy_blobs where num = c->>'num' and k = p_k for update;
  if coalesce(cur, 0) <> p_rev then return jsonb_build_object('ok', false, 'error', 'conflict', 'rev', coalesce(cur, 0)); end if;
  insert into academy_blobs(num, k, box, rev) values (c->>'num', p_k, p_box, coalesce(cur, 0) + 1)
    on conflict (num, k) do update set box = excluded.box, rev = excluded.rev, updated_at = now();
  return jsonb_build_object('ok', true, 'rev', coalesce(cur, 0) + 1);
end $$;

-- activation / PIN change / parent re-lock: replace the entry and the stored checks
create or replace function academy_set_entry(p_num text, p_role text, p_verifier text, p_entry jsonb, p_student_ver text, p_parent_ver text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare c jsonb;
begin
  c := _academy_check(p_num, p_role, p_verifier); if not (c->>'ok')::boolean then return c; end if;
  update academy_students set entry = p_entry,
    pin_check = case when p_student_ver is null then pin_check else _academy_h(p_student_ver) end,
    parent_check = case when p_parent_ver is null then parent_check else _academy_h(p_parent_ver) end,
    updated_at = now() where num = c->>'num';
  return jsonb_build_object('ok', true);
end $$;

-- admin: first-time setup is only possible while no admin exists (do it right after deploying)
create or replace function academy_admin_salt() returns text language sql security definer set search_path = public as $$ select salt from academy_admin where id = 1 $$;
drop function if exists academy_admin_init(text, text);
create or replace function academy_admin_init(p_salt text, p_verifier text, p_token text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
begin
  if exists (select 1 from academy_admin) then return jsonb_build_object('ok', false, 'error', 'admin already set'); end if;
  delete from academy_init_token where token_hash = _academy_h(p_token);
  if not found then return jsonb_build_object('ok', false, 'error', 'wrong setup token'); end if;
  insert into academy_admin(id, salt, check_hash) values (1, p_salt, _academy_h(p_verifier));
  return jsonb_build_object('ok', true);
end $$;
create or replace function _academy_is_admin(p_admin text) returns boolean language sql security definer set search_path = public, extensions
  as $$ select exists (select 1 from academy_admin where check_hash = _academy_h(p_admin)) $$;

create or replace function academy_admin_create(p_admin text, p_num text, p_entry jsonb, p_setup_ver text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not _academy_is_admin(p_admin) then return jsonb_build_object('ok', false, 'error', 'admin only'); end if;
  if exists (select 1 from academy_students where num = upper(p_num)) then return jsonb_build_object('ok', false, 'error', 'number exists'); end if;
  insert into academy_students(num, entry, pin_check) values (upper(p_num), p_entry, _academy_h(p_setup_ver));
  return jsonb_build_object('ok', true);
end $$;

-- admin reset: writes only the reset lock into the entry (the new PIN still needs the parent code)
create or replace function academy_admin_reset(p_admin text, p_num text, p_reset jsonb) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not _academy_is_admin(p_admin) then return jsonb_build_object('ok', false, 'error', 'admin only'); end if;
  update academy_students set entry = jsonb_set(entry, '{reset}', p_reset), updated_at = now() where num = upper(p_num);
  return jsonb_build_object('ok', found);
end $$;

-- admin sees numbers and activity only — never wrapped keys or verifiers
create or replace function academy_admin_list(p_admin text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not _academy_is_admin(p_admin) then return jsonb_build_object('ok', false, 'error', 'admin only'); end if;
  return jsonb_build_object('ok', true, 'students', (select coalesce(jsonb_agg(jsonb_build_object('num', num, 'status', entry->>'status',
    'created', entry->>'created', 'lastActive', entry->>'lastActive', 'parentLinked', (entry->'parent') is not null and entry->'parent' <> 'null'::jsonb) order by num), '[]'::jsonb)
    from academy_students));
end $$;

revoke all on all tables in schema public from anon, authenticated;
revoke all on function _academy_check(text,text,text), _academy_is_admin(text), _academy_h(text) from public, anon, authenticated;
grant execute on function academy_salts(text), academy_pull(text,text,text), academy_push(text,text,text,text,jsonb,int),
  academy_set_entry(text,text,text,jsonb,text,text), academy_admin_salt(), academy_admin_init(text,text,text),
  academy_admin_create(text,text,jsonb,text), academy_admin_reset(text,text,jsonb), academy_admin_list(text) to anon;
-- the app never uses Supabase Auth: signed-in users get nothing extra
revoke execute on function academy_salts(text), academy_pull(text,text,text), academy_push(text,text,text,text,jsonb,int),
  academy_set_entry(text,text,text,jsonb,text,text), academy_admin_salt(), academy_admin_init(text,text,text),
  academy_admin_create(text,text,jsonb,text), academy_admin_reset(text,text,jsonb), academy_admin_list(text) from public, authenticated;
