create table if not exists public.linkedin_connections (
  id text primary key check (id = 'personal'),
  token_ciphertext text not null,
  scope text not null default '',
  author_urn text,
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.linkedin_connections enable row level security;
revoke all on table public.linkedin_connections from anon, authenticated, public;
grant select,insert,update,delete on table public.linkedin_connections to service_role;
