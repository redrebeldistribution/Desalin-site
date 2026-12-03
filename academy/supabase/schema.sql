-- Desalin Academy — Supabase (free tier) schema for multi-device sync.
-- The server stores ONLY ciphertext and key-wrapping material. It never sees names, answers,
-- profiles or grades. Tables are closed to direct access (RLS on, no policies); clients go through
-- the SECURITY DEFINER functions below, which check a verifier and rate-limit wrong attempts.
-- Run once in the Supabase SQL editor. Then put the project URL + anon key in academy/config.js.

create extension if not exists pgcrypto;

create table if not exists academy_students (
  num          text primary key,                    -- DA-0001
  entry        jsonb not null,                      -- registry entry: salts, wrapped keys, status (no names)
  pin_check    text,                                -- sha256 of client PIN verifier
  parent_check text,                                -- sha256 of client parent-code verifier
  fails        int  not null default 0,
  locked_until timestamptz,
  updated_at   timestamptz not null default now()
);
create table if not exists academy_blobs (
  num        text references academy_students(num) on delete cascade,
  k          text not null,                         -- 'v' (learning record) or 'id' (identity)
  box        jsonb not null,                        -- {iv, ct} AES-GCM ciphertext
  rev        int not null default 1,
  updated_at timestamptz not null default now(),
  primary key (num, k)
);
create table if not exists academy_admin (id int primary key default 1, check_hash text not null);

alter table academy_students enable row level security;
alter table academy_blobs    enable row level security;
alter table academy_admin    enable row level security;
-- no policies = anon/authenticated roles cannot select/insert/update directly.

-- salts only (needed to compute a verifier client-side); never wrapped keys
create or replace function academy_salts(p_num text) returns jsonb
language sql security definer set search_path = public as $$
  select jsonb_build_object('pin', entry->'pin'->>'salt', 'parent', entry->'parent'->>'salt', 'status', entry->>'status')
  from academy_students where num = upper(p_num);
$$;

create or replace function _academy_check(p_num text, p_role text, p_verifier text) returns academy_students
language plpgsql security definer set search_path = public as $$
declare s academy_students; ok boolean;
begin
  select * into s from academy_students where num = upper(p_num) for update;
  if not found then raise exception 'unknown'; end if;
  if s.locked_until is not null and s.locked_until > now() then raise exception 'locked, try later'; end if;
  ok := encode(digest(p_verifier, 'sha256'), 'hex') = case when p_role = 'parent' then s.parent_check else s.pin_check end;
  if not ok then
    update academy_students set fails = fails + 1,
      locked_until = case when fails + 1 >= 5 then now() + interval '15 minutes' else null end where num = s.num;
    raise exception 'wrong code';
  end if;
  update academy_students set fails = 0, locked_until = null where num = s.num;
  return s;
end $$;

-- returns the registry entry + ciphertext blobs for one student, after the verifier matches
create or replace function academy_pull(p_num text, p_role text, p_verifier text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare s academy_students;
begin
  s := _academy_check(p_num, p_role, p_verifier);
  return jsonb_build_object('entry', s.entry,
    'blobs', (select coalesce(jsonb_object_agg(k, jsonb_build_object('box', box, 'rev', rev)), '{}'::jsonb) from academy_blobs where num = s.num));
end $$;

create or replace function academy_push(p_num text, p_role text, p_verifier text, p_k text, p_box jsonb, p_rev int) returns int
language plpgsql security definer set search_path = public as $$
declare s academy_students; cur int;
begin
  s := _academy_check(p_num, p_role, p_verifier);
  if p_k not in ('v','id') then raise exception 'bad key'; end if;
  select rev into cur from academy_blobs where num = s.num and k = p_k;
  if cur is not null and p_rev <> cur then raise exception 'conflict %', cur; end if;  -- client must pull + merge
  insert into academy_blobs(num,k,box,rev) values (s.num,p_k,p_box,coalesce(cur,0)+1)
    on conflict (num,k) do update set box = excluded.box, rev = excluded.rev, updated_at = now();
  return coalesce(cur,0)+1;
end $$;

-- student/parent re-lock (PIN change, activation): writes the new entry + checks
create or replace function academy_set_entry(p_num text, p_role text, p_verifier text, p_entry jsonb, p_pin_check text, p_parent_check text) returns void
language plpgsql security definer set search_path = public as $$
declare s academy_students;
begin
  s := _academy_check(p_num, p_role, p_verifier);
  update academy_students set entry = p_entry, pin_check = coalesce(p_pin_check, pin_check),
    parent_check = coalesce(p_parent_check, parent_check), updated_at = now() where num = s.num;
end $$;

-- admin: create number with setup-code check, list numbers/activity, issue reset
create or replace function academy_admin_create(p_admin text, p_num text, p_entry jsonb, p_setup_check text) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from academy_admin where check_hash = encode(digest(p_admin,'sha256'),'hex')) then raise exception 'admin only'; end if;
  insert into academy_students(num, entry, pin_check) values (upper(p_num), p_entry, p_setup_check);  -- setup code acts as first "PIN"
end $$;

create or replace function academy_admin_list(p_admin text) returns table(num text, status text, last_active text, parent_linked boolean)
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from academy_admin where check_hash = encode(digest(p_admin,'sha256'),'hex')) then raise exception 'admin only'; end if;
  return query select s.num, s.entry->>'status', s.entry->>'lastActive', (s.entry->'parent') is not null and s.entry->'parent' <> 'null'::jsonb from academy_students s order by s.num;
end $$;

revoke all on function _academy_check(text,text,text) from public, anon, authenticated;
grant execute on function academy_salts(text), academy_pull(text,text,text), academy_push(text,text,text,text,jsonb,int),
  academy_set_entry(text,text,text,jsonb,text,text), academy_admin_create(text,text,jsonb,text), academy_admin_list(text) to anon;

-- one-time admin setup (run by hand, replacing the value with the SHA-256 hex of your admin verifier,
-- which the Admin screen shows under "Sync setup"):
-- insert into academy_admin(id, check_hash) values (1, '<hex from admin screen>');
