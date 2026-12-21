-- Lovish Makeovers review moderation schema
-- Replace OWNER_AUTH_USER_UUID with the owner's Auth user UUID before running.
create extension if not exists pgcrypto;
create table if not exists public.reviews (
 id uuid primary key default gen_random_uuid(),
 customer_name text not null check (char_length(customer_name) between 1 and 70),
 rating integer not null check (rating between 1 and 5),
 service text not null check (char_length(service) between 1 and 90),
 review text not null check (char_length(review) between 1 and 600),
 status text not null default 'pending' check (status in ('pending','approved','rejected')),
 verified boolean not null default false,
 created_at timestamptz not null default now()
);
alter table public.reviews enable row level security;
grant select, insert on public.reviews to anon, authenticated;
grant update, delete on public.reviews to authenticated;
drop policy if exists "Anyone can submit pending reviews" on public.reviews;
create policy "Anyone can submit pending reviews" on public.reviews for insert to anon, authenticated
 with check (status='pending' and verified=false);
drop policy if exists "Public can read approved reviews" on public.reviews;
create policy "Public can read approved reviews" on public.reviews for select to anon, authenticated
 using (status='approved');
drop policy if exists "Owner can read all reviews" on public.reviews;
create policy "Owner can read all reviews" on public.reviews for select to authenticated
 using (auth.uid() = 'OWNER_AUTH_USER_UUID'::uuid);
drop policy if exists "Owner can moderate reviews" on public.reviews;
create policy "Owner can moderate reviews" on public.reviews for update to authenticated
 using (auth.uid() = 'OWNER_AUTH_USER_UUID'::uuid)
 with check (auth.uid() = 'OWNER_AUTH_USER_UUID'::uuid);
drop policy if exists "Owner can delete reviews" on public.reviews;
create policy "Owner can delete reviews" on public.reviews for delete to authenticated
 using (auth.uid() = 'OWNER_AUTH_USER_UUID'::uuid);
