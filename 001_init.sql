
-- Core schema (condensed)
create extension if not exists pgcrypto;

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  auth_uid uuid,
  full_name text,
  email text,
  phone text,
  role text default 'user',
  created_at timestamptz default now()
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text,
  active boolean default true,
  created_at timestamptz default now()
);

create table if not exists donations (
  id uuid primary key default gen_random_uuid(),
  donor_user_id uuid references users(id),
  donor_name text,
  donor_email text,
  donor_phone text,
  amount numeric(14,2) not null,
  currency text not null default 'KES',
  method text not null,
  provider_charge_id text,
  status text not null default 'pending',
  project_id uuid references projects(id),
  meta jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists volunteers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  name text, email text, phone text, skills text[], location text, availability text, status text default 'pending', created_at timestamptz default now()
);

create table if not exists transactions (
  id uuid primary key default gen_random_uuid(),
  donation_id uuid references donations(id) on delete cascade,
  type text,
  amount numeric(14,2),
  currency text,
  note text,
  created_at timestamptz default now()
);

create table if not exists admin_activity_log (
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references users(id),
  action text,
  meta jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create table if not exists impact_counters (
  id text primary key default 'singleton',
  total_donations numeric(18,2) default 0,
  total_volunteers int default 0,
  lives_helped int default 0,
  updated_at timestamptz default now()
);
insert into impact_counters (id) values ('singleton') on conflict do nothing;
