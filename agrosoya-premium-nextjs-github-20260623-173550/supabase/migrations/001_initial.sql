create extension if not exists pgcrypto;

create type public.app_role as enum ('admin', 'editor', 'ventas');
create type public.client_type as enum ('mayorista', 'minorista', 'exportador');
create type public.stock_status as enum ('disponible', 'por_cosechar', 'agotado');
create type public.quote_status as enum ('nueva', 'en_proceso', 'ganada', 'perdida', 'anulada');
create type public.order_status as enum ('recibido', 'preparando', 'en_despacho', 'entregado', 'observado', 'anulado');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role public.app_role not null default 'ventas',
  full_name text not null,
  phone text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  line text not null,
  name text not null,
  short_description text not null,
  technical_specs jsonb not null default '{}'::jsonb,
  hero_image_url text,
  stock_status public.stock_status not null default 'por_cosechar',
  next_harvest_date date,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  sort_order int not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_presentations (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete restrict,
  label text not null,
  unit text not null default 'TM',
  package_type text,
  min_volume numeric(12,2) not null default 1,
  reference_price_min_usd numeric(12,2),
  reference_price_max_usd numeric(12,2),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.lots (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete restrict,
  code text not null unique,
  origin_zone text not null,
  harvest_date date,
  available_tm numeric(12,2) not null default 0,
  humidity_pct numeric(5,2),
  protein_pct numeric(5,2),
  oil_pct numeric(5,2),
  stock_status public.stock_status not null default 'por_cosechar',
  qr_public_path text not null,
  notes text,
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.lot_certificates (
  id uuid primary key default gen_random_uuid(),
  lot_id uuid not null references public.lots(id) on delete restrict,
  title text not null,
  certificate_type text not null,
  file_url text not null,
  issued_by text,
  issued_at date,
  expires_at date,
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  client_type public.client_type not null,
  company_name text,
  contact_name text not null,
  whatsapp text not null,
  email text,
  country text default 'Bolivia',
  city text,
  product_id uuid references public.products(id) on delete restrict,
  presentation_id uuid references public.product_presentations(id) on delete restrict,
  volume_tm numeric(12,2) not null check (volume_tm > 0),
  destination text not null,
  logistics_mode text,
  estimated_price_min_usd numeric(12,2),
  estimated_price_max_usd numeric(12,2),
  estimated_lead_time_days int,
  status public.quote_status not null default 'nueva',
  source text not null default 'web',
  utm jsonb not null default '{}'::jsonb,
  internal_notes text,
  customer_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.quote_events (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid not null references public.quote_requests(id) on delete restrict,
  actor_id uuid references public.profiles(id) on delete set null,
  event_type text not null,
  from_status public.quote_status,
  to_status public.quote_status,
  note text,
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid references public.quote_requests(id) on delete restrict,
  tracking_code text not null unique,
  status public.order_status not null default 'recibido',
  customer_visible_note text,
  estimated_delivery_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_events (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  status public.order_status not null,
  public_note text,
  internal_note text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null,
  body_md text not null,
  locale text not null default 'es',
  cover_image_url text,
  seo_title text,
  seo_description text,
  published_at timestamptz,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.gallery_assets (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  asset_url text not null,
  asset_type text not null default 'image',
  alt_text text not null,
  category text not null,
  sort_order int not null default 100,
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  segment public.client_type not null,
  quote text not null,
  person_name text,
  company_name text,
  role text,
  photo_url text,
  is_public boolean not null default true,
  sort_order int not null default 100,
  created_at timestamptz not null default now()
);

create table public.app_settings (
  key text primary key,
  value jsonb not null,
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);

create index idx_products_active_status on public.products (is_active, stock_status, sort_order);
create index idx_lots_code_public on public.lots (code, is_public);
create index idx_quotes_status_created on public.quote_requests (status, created_at desc);
create index idx_orders_tracking_code on public.orders (tracking_code);

create or replace function public.current_role()
returns public.app_role
language sql
stable
security definer
set search_path = public
as $$
  select role
  from public.profiles
  where id = auth.uid()
    and is_active = true
  limit 1;
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$ select public.current_role() = 'admin'; $$;

create or replace function public.can_manage_catalog()
returns boolean
language sql
stable
security definer
set search_path = public
as $$ select public.current_role() in ('admin', 'editor'); $$;

create or replace function public.can_manage_quotes()
returns boolean
language sql
stable
security definer
set search_path = public
as $$ select public.current_role() in ('admin', 'editor', 'ventas'); $$;

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.product_presentations enable row level security;
alter table public.lots enable row level security;
alter table public.lot_certificates enable row level security;
alter table public.quote_requests enable row level security;
alter table public.quote_events enable row level security;
alter table public.orders enable row level security;
alter table public.order_events enable row level security;
alter table public.blog_posts enable row level security;
alter table public.gallery_assets enable row level security;
alter table public.testimonials enable row level security;
alter table public.app_settings enable row level security;

create policy "public read active products" on public.products for select using (is_active = true);
create policy "catalog managers insert products" on public.products for insert with check (public.can_manage_catalog());
create policy "catalog managers update products" on public.products for update using (public.can_manage_catalog()) with check (public.can_manage_catalog());

create policy "public read active presentations" on public.product_presentations for select using (is_active = true);
create policy "catalog managers manage presentations" on public.product_presentations for all using (public.can_manage_catalog()) with check (public.can_manage_catalog());

create policy "public read public lots" on public.lots for select using (is_public = true);
create policy "catalog managers manage lots" on public.lots for all using (public.can_manage_catalog()) with check (public.can_manage_catalog());

create policy "public read public certificates" on public.lot_certificates for select using (is_public = true);
create policy "catalog managers manage certificates" on public.lot_certificates for all using (public.can_manage_catalog()) with check (public.can_manage_catalog());

create policy "anyone can create quotes" on public.quote_requests for insert with check (true);
create policy "sales can read quotes" on public.quote_requests for select using (public.can_manage_quotes());
create policy "sales can update quotes" on public.quote_requests for update using (public.can_manage_quotes()) with check (public.can_manage_quotes());

create policy "sales can manage quote events" on public.quote_events for all using (public.can_manage_quotes()) with check (public.can_manage_quotes());
create policy "sales can manage orders" on public.orders for all using (public.can_manage_quotes()) with check (public.can_manage_quotes());
create policy "sales can manage order events" on public.order_events for all using (public.can_manage_quotes()) with check (public.can_manage_quotes());

create policy "public read published blog" on public.blog_posts for select using (is_published = true and published_at <= now());
create policy "editors manage blog" on public.blog_posts for all using (public.can_manage_catalog()) with check (public.can_manage_catalog());
create policy "public read gallery" on public.gallery_assets for select using (is_public = true);
create policy "editors manage gallery" on public.gallery_assets for all using (public.can_manage_catalog()) with check (public.can_manage_catalog());
create policy "public read testimonials" on public.testimonials for select using (is_public = true);
create policy "editors manage testimonials" on public.testimonials for all using (public.can_manage_catalog()) with check (public.can_manage_catalog());
create policy "admins manage settings" on public.app_settings for all using (public.is_admin()) with check (public.is_admin());

insert into public.products (slug, line, name, short_description, stock_status, is_featured, sort_order)
values
  ('grano-de-soya', 'grano', 'Grano de soya', 'Grano seleccionado para industria, alimento y comercializacion mayorista.', 'disponible', true, 10),
  ('torta-harina-de-soya', 'harina', 'Torta / harina de soya', 'Materia prima de alto valor proteico para alimento balanceado.', 'por_cosechar', true, 20),
  ('aceite-de-soya', 'aceite', 'Aceite de soya para canales comerciales e industriales.', 'por_cosechar', true, 30),
  ('semilla-de-soya', 'semilla', 'Semilla orientada a productores bajo disponibilidad de campana.', 'agotado', true, 40);
