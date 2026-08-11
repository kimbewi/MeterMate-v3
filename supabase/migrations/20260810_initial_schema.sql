-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. Submeters Table
create table public.submeters (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    description text,
    location text,
    meter_identifier text unique,
    is_active boolean default true,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Electricity Bills (Main Bill)
create table public.electricity_bills (
    id uuid default uuid_generate_v4() primary key,
    billing_period text not null, 
    provider text,
    statement_date date,
    due_date date,
    total_amount numeric(10, 2) not null,
    total_kwh numeric(10, 2) not null,
    rate_per_kwh numeric(10, 4),
    gmail_message_id text unique,
    source_email text,
    extraction_status text default 'pending', 
    verified boolean default false,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. Billing Periods (Ties main bills to submeter cycles)
create table public.billing_periods (
    id uuid default uuid_generate_v4() primary key,
    period text not null unique, 
    status text default 'Draft', 
    rate_per_kwh numeric(10, 4) not null,
    main_bill_id uuid references public.electricity_bills(id),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
    finalized_at timestamp with time zone
);

-- 4. Meter Readings
create table public.meter_readings (
    id uuid default uuid_generate_v4() primary key,
    submeter_id uuid references public.submeters(id) not null,
    billing_period_id uuid references public.billing_periods(id) not null,
    previous_reading numeric(10, 2) not null,
    current_reading numeric(10, 2) not null,
    consumption_kwh numeric(10, 2) generated always as (current_reading - previous_reading) stored,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
    unique(submeter_id, billing_period_id) 
);

-- 5. Submeter Bills
create table public.submeter_bills (
    id uuid default uuid_generate_v4() primary key,
    billing_period_id uuid references public.billing_periods(id) not null,
    submeter_id uuid references public.submeters(id) not null,
    meter_reading_id uuid references public.meter_readings(id) not null,
    consumption_kwh numeric(10, 2) not null,
    rate_per_kwh numeric(10, 4) not null,
    amount numeric(10, 2) generated always as (consumption_kwh * rate_per_kwh) stored,
    status text default 'Draft',
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Simple RLS for single admin (Requires authenticated Supabase user)
alter table public.submeters enable row level security;
alter table public.electricity_bills enable row level security;
alter table public.billing_periods enable row level security;
alter table public.meter_readings enable row level security;
alter table public.submeter_bills enable row level security;

create policy "Allow full access to authenticated users" on public.submeters for all to authenticated using (true);
create policy "Allow full access to authenticated users" on public.electricity_bills for all to authenticated using (true);
create policy "Allow full access to authenticated users" on public.billing_periods for all to authenticated using (true);
create policy "Allow full access to authenticated users" on public.meter_readings for all to authenticated using (true);
create policy "Allow full access to authenticated users" on public.submeter_bills for all to authenticated using (true);