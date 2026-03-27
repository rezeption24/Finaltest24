-- Run this in your Supabase SQL editor

-- Customers table (linked to auth.users)
create table public.customers (
  id uuid references auth.users on delete cascade primary key,
  company_name text,
  plan text default 'starter',
  plan_calls_limit integer default 100,
  plan_minutes_limit integer default 500,
  created_at timestamp with time zone default now()
);

-- Calls table
create table public.calls (
  id uuid default gen_random_uuid() primary key,
  customer_id uuid references public.customers on delete cascade,
  caller_number text,
  duration_seconds integer default 0,
  status text default 'answered', -- answered | missed
  topic text,
  summary text,
  created_at timestamp with time zone default now()
);

-- Row Level Security
alter table public.customers enable row level security;
alter table public.calls enable row level security;

-- Policies: customers can only see their own data
create policy "Customers see own profile"
  on public.customers for select
  using (auth.uid() = id);

create policy "Customers see own calls"
  on public.calls for select
  using (auth.uid() = customer_id);

-- Insert demo data (replace with real customer UUID after signup)
-- insert into public.customers (id, company_name, plan, plan_calls_limit, plan_minutes_limit)
-- values ('YOUR-USER-UUID', 'Demo GmbH', 'professional', 500, 2000);
