-- Run once in Supabase SQL editor. No public access.
create table public.leads (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 email text not null,
 company text not null,
 sector text not null,
 problem text not null,
 status text not null default 'new' check(status in ('new','qualified','meeting','proposal','won','lost')),
 privacy_accepted_at timestamptz not null default now()
);
create table public.content_queue (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 channel text not null check(channel in ('instagram','linkedin','blog')),
 body text not null,
 status text not null default 'draft' check(status in ('draft','approved','published','failed')),
 scheduled_at timestamptz,
 external_id text
);
alter table public.leads enable row level security;
alter table public.content_queue enable row level security;
-- Only server-side service role can access until explicit admin policies are installed.
