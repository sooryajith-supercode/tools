-- Report v3 (Phase 1): server-side report storage and extra lead fields.
-- Run in the Supabase SQL editor or with `supabase db push`.

create table if not exists public.reports_v3 (
  id uuid primary key,
  domain text not null,
  created_at timestamptz not null default now(),
  scanned_at timestamptz not null default now(),
  -- salted hash of the requester's IP, for rate limiting only
  ip_hash text,
  -- full stored report, including crawled page text: never exposed to the browser
  report jsonb not null,
  -- AI spend for this report, for the daily spend cap and cost reporting
  cost_usd numeric(10, 5) not null default 0
);

create index if not exists reports_v3_domain_scanned_idx on public.reports_v3 (domain, scanned_at desc);
create index if not exists reports_v3_ip_created_idx on public.reports_v3 (ip_hash, created_at desc);
create index if not exists reports_v3_created_idx on public.reports_v3 (created_at);

-- Row-level security on with no policies: only the service-role key (server) can read or write.
alter table public.reports_v3 enable row level security;

-- Lead record fields (section 9 of the plan). competitor_added comes with the side-by-side comparison.
alter table public.scanned_urls
  add column if not exists report_id uuid references public.reports_v3 (id) on delete set null,
  add column if not exists personal_email boolean,
  add column if not exists understanding_label text,
  add column if not exists critical_count integer,
  add column if not exists mention_label text,
  add column if not exists revamp_timing text,
  add column if not exists sections_viewed text[],
  -- Advanced report access: verified (emailed code at the site's domain), requested, approved
  add column if not exists access_status text;

create index if not exists scanned_urls_report_id_idx on public.scanned_urls (report_id);


