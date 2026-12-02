-- ALMA store schema. Run once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  size text,
  marketing boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.orders (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  phone text not null,
  email text,
  city text not null,
  address text not null,
  notes text,
  items jsonb not null,
  subtotal int not null,
  shipping int not null,
  total int not null,
  status text not null default 'new',
  created_at timestamptz default now()
);

create table if not exists public.waitlist (
  id bigint generated always as identity primary key,
  full_name text not null,
  phone text not null,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.orders enable row level security;
alter table public.waitlist enable row level security;

-- profiles: each user sees and edits only their own row
drop policy if exists "own profile read" on public.profiles;
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
drop policy if exists "own profile write" on public.profiles;
create policy "own profile write" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update using (auth.uid() = id);

-- orders: placed only through place_order() below; logged-in users see their own orders
drop policy if exists "own orders read" on public.orders;
create policy "own orders read" on public.orders for select using (auth.uid() = user_id);

-- waitlist: anyone can join, nobody can read from the site
drop policy if exists "join waitlist" on public.waitlist;
create policy "join waitlist" on public.waitlist for insert with check (true);

-- create the profile automatically when someone signs up
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, phone, size, marketing)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    new.raw_user_meta_data->>'phone',
    new.raw_user_meta_data->>'size',
    coalesce((new.raw_user_meta_data->>'marketing')::boolean, false)
  );
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- discount codes (one use per phone number)
alter table public.orders add column if not exists coupon text;
alter table public.orders add column if not exists discount int not null default 0;

-- place an order (works for guests too) and return its number.
-- prices are re-checked here so nobody can change them in the browser.
create or replace function public.place_order(o jsonb) returns bigint
language plpgsql security definer set search_path = public as $$
declare
  -- launch prices until 2027-01-07 (Israel time), then regular prices. Keep in sync with lib/products.ts
  price_list jsonb := case when now() < '2027-01-08 00:00:00+02' then '{"tee":79,"hoodie":179,"cap":59,"couple-set":139,"raw-tee":109,"slash-tee":109,"pleated-trousers":239,"wool-jacket":429,"varsity-jacket":559,"track-pants":219,"knit-polo":239,"stripe-crew":189}'::jsonb
                           else '{"tee":99,"hoodie":219,"cap":79,"couple-set":179,"raw-tee":129,"slash-tee":129,"pleated-trousers":279,"wool-jacket":499,"varsity-jacket":649,"track-pants":249,"knit-polo":279,"stripe-crew":219}'::jsonb end;
  it jsonb; sub int := 0; ship int; new_id bigint;
  code text := upper(trim(coalesce(o->>'coupon', '')));
  pct int := 0; disc int := 0;
  ph text := regexp_replace(coalesce(o->>'phone', ''), '\D', '', 'g');
begin
  for it in select * from jsonb_array_elements(o->'items') loop
    if price_list->>(it->>'id') is null then raise exception 'unknown product'; end if;
    sub := sub + (price_list->>(it->>'id'))::int * greatest(1, least(20, (it->>'qty')::int));
  end loop;
  if sub = 0 then raise exception 'empty order'; end if;
  ship := case when sub >= 299 then 0 else 29 end;
  -- discount codes. Keep in sync with COUPONS in lib/config.ts
  if code <> '' then
    pct := case when code = 'SECONDLINE' and now() < '2027-01-08 00:00:00+02' then 15 else 0 end;
    if pct = 0 then raise exception 'bad coupon'; end if;
    if exists (select 1 from orders where coupon = code and regexp_replace(coalesce(phone, ''), '\D', '', 'g') = ph) then
      raise exception 'coupon used';
    end if;
    disc := round(sub * pct / 100.0);
  end if;
  insert into orders (user_id, customer_name, phone, email, city, address, notes, items, subtotal, shipping, total, coupon, discount)
  values (auth.uid(), o->>'name', o->>'phone', o->>'email', o->>'city', o->>'address', o->>'notes', o->'items', sub, ship, sub - disc + ship, nullif(code, ''), disc)
  returning id into new_id;
  return new_id;
end; $$;
grant execute on function public.place_order(jsonb) to anon, authenticated;
