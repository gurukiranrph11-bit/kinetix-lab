-- KINETIX LAB PostgreSQL Schema (Supabase)
-- Run this in your Supabase SQL Editor to provision lead & booking tables.

create extension if not exists "pgcrypto";

create table if not exists public.trial_leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  goal text not null,
  preferred_time text not null,
  status text not null default 'New',
  created_at timestamptz not null default now()
);

create table if not exists public.class_bookings (
  id uuid primary key default gen_random_uuid(),
  class_id text not null,
  class_name text,
  member_name text not null,
  phone text not null,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.trial_leads enable row level security;
alter table public.class_bookings enable row level security;

-- Allow anonymous inserts from the KINETIX LAB frontend API
create policy "Allow public insert on trial_leads"
  on public.trial_leads
  for insert
  to anon, authenticated
  with check (true);

create policy "Allow read and update on trial_leads"
  on public.trial_leads
  for select
  to anon, authenticated
  using (true);

create policy "Allow update status on trial_leads"
  on public.trial_leads
  for update
  to anon, authenticated
  using (true);

create policy "Allow public insert on class_bookings"
  on public.class_bookings
  for insert
  to anon, authenticated
  with check (true);

create policy "Allow read on class_bookings"
  on public.class_bookings
  for select
  to anon, authenticated
  using (true);
