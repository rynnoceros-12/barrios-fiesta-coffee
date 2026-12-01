-- ============================================================
-- Barrios Fiesta Coffee: database schema
-- Paste this into Supabase > SQL Editor > Run, then run seed.sql.
-- It rebuilds the database from nothing (it drops the old tables first).
-- ============================================================

drop table if exists order_items;
drop table if exists orders;
drop table if exists products;

-- 1. PRODUCTS: the lattes we sell
create table products (
  id          bigint generated always as identity primary key,
  sku         text    not null unique,
  name        text    not null,
  category    text    not null,            -- luzon / visayas / mindanao
  description text,                         -- the story of the local ingredient
  price       numeric(10,2) not null check (price >= 0),
  stock       integer not null default 0 check (stock >= 0),
  image_url   text,
  created_at  timestamptz not null default now()
);

-- 2. ORDERS: one row per customer purchase (stays empty until the Finals)
create table orders (
  id             bigint generated always as identity primary key,
  token          uuid    not null default gen_random_uuid(),
  customer_name  text    not null,
  customer_email text    not null,
  subtotal       numeric(10,2) not null default 0,
  shipping       numeric(10,2) not null default 0,
  total          numeric(10,2) not null default 0,
  created_at     timestamptz not null default now()
);

-- 3. ORDER_ITEMS: which lattes are inside each order (stays empty until the Finals)
create table order_items (
  id         bigint generated always as identity primary key,
  order_id   bigint  not null references orders(id) on delete cascade,
  product_id bigint  not null references products(id),
  quantity   integer not null check (quantity > 0),
  unit_price numeric(10,2) not null,
  line_total numeric(10,2) not null
);

-- ============================================================
-- SECURITY: Row Level Security (RLS) is the lock on each table.
-- RLS ON with no policy = nobody using the publishable key may touch the table.
-- ============================================================
alter table products    enable row level security;
alter table orders      enable row level security;
alter table order_items enable row level security;

-- Only products get a "read" rule. orders and order_items get NO read policy,
-- so nobody can list other people's orders.
create policy "anyone may read products"
  on products for select to anon using (true);

grant select on products to anon;   -- Supabase needs the grant AND the policy
