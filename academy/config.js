// Site configuration. Leave SUPABASE_URL empty for device-only mode (everything works offline on one device).
// To sync between devices: create a free Supabase project, run academy/supabase/schema.sql, then fill these in.
// Use the PUBLISHABLE key (starts with sb_publishable_…; older projects call it the "anon" key). It is public by design;
// the database only accepts the locked-down functions in schema.sql. NEVER put the secret key (sb_secret_…) here.
export const SUPABASE_URL = '';          // e.g. 'https://abcdefghijkl.supabase.co'
export const SUPABASE_ANON_KEY = '';     // the publishable key
