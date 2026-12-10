-- Reference schema deployed to project rrkyecxxjbzrpsyxiebr on 2026-12-10.
-- Database migration name: initialize_private_crm_and_content_queue.
-- This file documents the live schema; avoid applying twice.

create table public.leads (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 email text not null check(length(email) between 5 and 254),
 company text not null check(length(company) between 1 and 200),
 sector text not null check(length(sector) between 1 and 200),
 problem text not null check(length(problem) between 1 and 4000),
 status text not null default 'new' check(status in ('new','qualified','meeting','proposal','won','lost')),
 source text not null default 'website',
 privacy_accepted_at timestamptz not null
);
create index leads_created_at_idx on public.leads(created_at desc);
create index leads_status_idx on public.leads(status);

create table public.content_queue (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now(),
 channel text not null check(channel in ('instagram','facebook','linkedin','blog')),
 body text not null check(length(body) between 1 and 10000),
 status text not null default 'draft' check(status in ('draft','approved','published','failed')),
 scheduled_at timestamptz,
 published_at timestamptz,
 external_id text
);
create index content_queue_status_schedule_idx on public.content_queue(status, scheduled_at);

alter table public.leads enable row level security;
alter table public.content_queue enable row level security;
revoke all on public.leads from anon, authenticated;
revoke all on public.content_queue from anon, authenticated;
-- No public policies. Server-only authorization will be implemented before production access.
