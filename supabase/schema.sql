-- Run this in Supabase → SQL Editor → New query → Run

create extension if not exists "pgcrypto";

create table if not exists public.visitors (
  id uuid primary key default gen_random_uuid(),
  session_id text not null unique,
  country text,
  city text,
  region text,
  referrer text,
  user_agent text,
  device_type text,
  first_seen timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  visit_count integer not null default 1,
  is_returning boolean not null default false
);

create table if not exists public.page_events (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  section text not null,
  event_type text not null,
  duration_ms integer default 0,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  session_id text,
  name text not null,
  email text not null,
  message text not null,
  signal_score integer not null default 0,
  signal_label text not null default 'unknown',
  status text not null default 'new',
  admin_notes text,
  visitor_context jsonb default '{}'::jsonb,
  almost_submitted boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.form_signals (
  id uuid primary key default gen_random_uuid(),
  session_id text not null unique,
  focused_fields text[] default array[]::text[],
  reached_contact boolean not null default false,
  updated_at timestamptz not null default now()
);

create index if not exists idx_page_events_session on public.page_events(session_id);
create index if not exists idx_page_events_section on public.page_events(section);
create index if not exists idx_messages_created on public.messages(created_at desc);
create index if not exists idx_messages_status on public.messages(status);
create index if not exists idx_visitors_last_seen on public.visitors(last_seen desc);

alter table public.visitors enable row level security;
alter table public.page_events enable row level security;
alter table public.messages enable row level security;
alter table public.form_signals enable row level security;

-- No public read/write policies — API uses service role key server-side only.
