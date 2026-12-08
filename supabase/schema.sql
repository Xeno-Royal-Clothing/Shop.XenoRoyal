create extension if not exists pgcrypto;

create type public.user_role as enum ('customer','admin');
create type public.order_status as enum ('pending','confirmed','processing','shipped','delivered','cancelled','returned','refunded');
create type public.payment_method as enum ('cod','bkash','nagad','rocket');
create type public.payment_status as enum ('unpaid','pending','paid','failed','refunded');

create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text, phone text, role public.user_role not null default 'customer',
 created_at timestamptz not null default now()
);
create function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin insert into public.profiles(id,full_name) values(new.id,new.raw_user_meta_data->>'full_name'); return new; end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

create table public.products (
 id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null,
 description text, price integer not null check(price>=0), compare_at_price integer,
 category text not null, image_url text, is_featured boolean not null default false,
 is_active boolean not null default true, created_at timestamptz not null default now()
);
create table public.product_variants (
 id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade,
 size text, color text, stock integer not null default 0 check(stock>=0), sku text unique
);
create table public.orders (
 id uuid primary key default gen_random_uuid(), order_number text unique not null,
 user_id uuid references public.profiles(id), customer_name text not null, customer_email text,
 phone text not null, address text not null, district text not null, area text,
 status public.order_status not null default 'pending',
 payment_method public.payment_method not null default 'cod',
 payment_status public.payment_status not null default 'unpaid',
 subtotal integer not null, delivery_fee integer not null default 0, discount integer not null default 0,
 total integer not null, coupon_code text, notes text, created_at timestamptz not null default now()
);
create table public.order_items (
 id uuid primary key default gen_random_uuid(), order_id uuid not null references public.orders(id) on delete cascade,
 product_id uuid references public.products(id), variant_id uuid references public.product_variants(id),
 product_name text not null, variant_label text, quantity integer not null check(quantity>0),
 unit_price integer not null, line_total integer not null
);
create table public.reviews (
 id uuid primary key default gen_random_uuid(), product_id uuid not null references public.products(id) on delete cascade,
 user_id uuid not null references public.profiles(id) on delete cascade,
 order_id uuid references public.orders(id), rating integer not null check(rating between 1 and 5),
 body text, image_urls text[] default '{}', is_approved boolean not null default false,
 created_at timestamptz not null default now(), unique(product_id,user_id,order_id)
);
create table public.wishlists (
 user_id uuid not null references public.profiles(id) on delete cascade,
 product_id uuid not null references public.products(id) on delete cascade,
 created_at timestamptz not null default now(), primary key(user_id,product_id)
);
create table public.coupons (
 id uuid primary key default gen_random_uuid(), code text unique not null,
 discount_type text not null check(discount_type in ('percent','fixed')),
 discount_value integer not null check(discount_value>0),
 minimum_order integer not null default 0, max_uses integer, used_count integer not null default 0,
 starts_at timestamptz, expires_at timestamptz, is_active boolean not null default true
);
create table public.store_settings (
 id integer primary key default 1 check(id=1),
 faridpur_delivery_min integer not null default 0,
 faridpur_delivery_max integer not null default 70,
 national_delivery_min integer not null default 70,
 national_delivery_max integer not null default 150,
 free_delivery_enabled boolean not null default false,
 free_delivery_minimum integer,
 whatsapp_number text not null default '8801703498975',
 business_email text not null default 'contact.stellararc@gmail.com',
 updated_at timestamptz not null default now()
);
insert into public.store_settings(id) values(1) on conflict do nothing;

create index products_active_idx on public.products(is_active,created_at desc);
create index orders_user_idx on public.orders(user_id,created_at desc);
create index orders_status_idx on public.orders(status);
create index variants_product_idx on public.product_variants(product_id);

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.reviews enable row level security;
alter table public.wishlists enable row level security;
alter table public.coupons enable row level security;
alter table public.store_settings enable row level security;

create function public.is_admin() returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.profiles where id=auth.uid() and role='admin');
$$;

create policy "Public read active products" on public.products for select using(is_active or public.is_admin());
create policy "Admin manages products" on public.products for all using(public.is_admin()) with check(public.is_admin());
create policy "Public read variants of active products" on public.product_variants for select using(exists(select 1 from public.products p where p.id=product_id and p.is_active) or public.is_admin());
create policy "Admin manages variants" on public.product_variants for all using(public.is_admin()) with check(public.is_admin());
create policy "Users read own profile" on public.profiles for select using(id=auth.uid() or public.is_admin());
create policy "Users update own profile" on public.profiles for update using(id=auth.uid()) with check(id=auth.uid() and role='customer');
create policy "Admin manages profiles" on public.profiles for all using(public.is_admin()) with check(public.is_admin());
create policy "Users read own orders" on public.orders for select using(user_id=auth.uid() or public.is_admin());
create policy "Admin manages orders" on public.orders for all using(public.is_admin()) with check(public.is_admin());
create policy "Users read own order items" on public.order_items for select using(exists(select 1 from public.orders o where o.id=order_id and o.user_id=auth.uid()) or public.is_admin());
create policy "Admin manages order items" on public.order_items for all using(public.is_admin()) with check(public.is_admin());
create policy "Read approved reviews" on public.reviews for select using(is_approved or user_id=auth.uid() or public.is_admin());
create policy "Users create own reviews" on public.reviews for insert with check(user_id=auth.uid());
create policy "Admin moderates reviews" on public.reviews for all using(public.is_admin()) with check(public.is_admin());
create policy "Users manage own wishlist" on public.wishlists for all using(user_id=auth.uid() or public.is_admin()) with check(user_id=auth.uid() or public.is_admin());
create policy "Read active coupons" on public.coupons for select using(is_active);
create policy "Admin manages coupons" on public.coupons for all using(public.is_admin()) with check(public.is_admin());
create policy "Public reads delivery settings" on public.store_settings for select using(true);
create policy "Admin manages store settings" on public.store_settings for all using(public.is_admin()) with check(public.is_admin());

-- Demo catalogue. Replace these sample products and photos before launch.
insert into public.products(slug,name,description,price,compare_at_price,category,image_url,is_featured) values
('essential-black-tee','Essential Black Tee','A refined everyday essential with a relaxed silhouette.',890,1090,'T-Shirts','https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900',true),
('royal-white-tee','Royal White Tee','Clean lines and a premium everyday feel.',990,null,'T-Shirts','https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=900',true),
('midnight-hoodie','Midnight Hoodie','A comfortable layer for cooler days.',1890,2190,'Hoodies','https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900',true),
('urban-cargo','Urban Cargo Pants','Utility-inspired styling for daily wear.',1690,null,'Pants','https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900',false)
on conflict(slug) do nothing;

insert into public.product_variants(product_id,size,stock)
select id,s,10 from public.products cross join (values('S'),('M'),('L'),('XL')) as sizes(s)
where slug in ('essential-black-tee','royal-white-tee','midnight-hoodie','urban-cargo');
