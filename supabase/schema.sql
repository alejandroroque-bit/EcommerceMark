-- ============================================================
-- DPM3 Ecommerce · Esquema inicial (Supabase / Postgres)
-- Catalogo de productos + guia de compatibilidad + destacados
-- ============================================================

-- PRODUCTOS ----------------------------------------------------
create table if not exists public.products (
  id           integer primary key,
  category     text not null,
  images       jsonb not null default '[]'::jsonb,
  specs_image  text,
  sku          text not null,
  specs        text,
  price        numeric(10,2) not null default 0,
  old_price    numeric(10,2),
  title        text not null,
  brand        text,
  model        text,
  description  text,
  badges       jsonb not null default '[]'::jsonb,
  breadcrumbs  text,
  specs_groups jsonb,
  pdf_url      text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists idx_products_category on public.products (category);
create index if not exists idx_products_brand    on public.products (brand);
create index if not exists idx_products_model    on public.products (model);
create index if not exists idx_products_sku      on public.products (sku);

-- GUIA DE COMPATIBILIDAD (que bateria le queda a cada vehiculo) --
create table if not exists public.battery_fits (
  id          bigint generated always as identity primary key,
  brand       text not null,
  model       text not null,
  year_range  text not null,
  battery_ids integer[] not null,
  unique (brand, model, year_range)
);

create index if not exists idx_battery_fits_brand on public.battery_fits (brand);

-- PRODUCTOS DESTACADOS (home) ----------------------------------
create table if not exists public.featured_products (
  product_id integer primary key references public.products (id) on delete cascade,
  position   integer not null unique,
  created_at timestamptz not null default now()
);

-- Seguridad: lectura publica, escrituras restringidas -----------
alter table public.products        enable row level security;
alter table public.battery_fits    enable row level security;
alter table public.featured_products enable row level security;

drop policy if exists "products_public_read" on public.products;
create policy "products_public_read"
  on public.products for select
  using (true);

drop policy if exists "battery_fits_public_read" on public.battery_fits;
create policy "battery_fits_public_read"
  on public.battery_fits for select
  using (true);

drop policy if exists "featured_public_read" on public.featured_products;
create policy "featured_public_read"
  on public.featured_products for select
  using (true);

-- ADMINISTRADORES (panel /admin) ------------------------------
-- Acceso solo desde el servidor (rutas de API), sin exposicion publica.
create table if not exists public.admins (
  id            bigint generated always as identity primary key,
  username      text not null unique,
  password_hash text not null,
  created_at    timestamptz not null default now()
);

alter table public.admins enable row level security;