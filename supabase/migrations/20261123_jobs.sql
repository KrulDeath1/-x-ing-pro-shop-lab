-- X-ING Pro Shop Lab: Shop plan work board (drill / service jobs) + the shop's service price list.
-- Applied to Supabase project yeoraqksuvaohauxvvgt on 2026-11-23 (as migration "jobs").
-- A job is one ball a customer dropped off: who (bowler_key, same key as public.customers), which ball from their
-- arsenal plus a snapshot of that arsenal record (ball, layout, grip / fit) as it was at drop-off, the services with
-- their prices, the status column on the board, and the dates.
-- Only a paid Shop account can read or write jobs, enforced here with private.is_paid_shop() (see 20261110_customers.sql).
-- The price list is the synced user_store key 'xing.services' ([{name, price}]), so the allowed-keys check widens.

create table public.jobs (
  id                 uuid primary key default gen_random_uuid(),
  shop_id            uuid not null default auth.uid() references auth.users (id) on delete cascade,
  bowler_key         text not null check (length(bowler_key) between 1 and 200),
  ball_id            text check (length(ball_id) <= 80),           -- the arsenal record's id (null: ball not in the arsenal)
  ball_name          text check (length(ball_name) <= 200),
  snapshot           jsonb check (snapshot is null or (jsonb_typeof(snapshot) = 'object' and pg_column_size(snapshot) <= 65536)),
  services           jsonb not null default '[]' check (jsonb_typeof(services) = 'array' and pg_column_size(services) <= 16384),
  status             text not null default 'dropped_off' check (status in ('dropped_off', 'in_progress', 'ready', 'picked_up')),
  dropped_on         date not null default current_date,
  promised_on        date,
  status_changed_at  timestamptz not null default now(),
  ready_at           timestamptz,                                   -- when it last moved to Ready (the weekly summary counts it done that week)
  notes              text check (length(notes) <= 2000),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);
create index jobs_shop_status on public.jobs (shop_id, status);
alter table public.jobs enable row level security;

create policy "jobs: shop reads own"   on public.jobs for select to authenticated
  using (shop_id = (select auth.uid()) and (select private.is_paid_shop()));
create policy "jobs: shop inserts own" on public.jobs for insert to authenticated
  with check (shop_id = (select auth.uid()) and (select private.is_paid_shop()));
create policy "jobs: shop updates own" on public.jobs for update to authenticated
  using (shop_id = (select auth.uid()) and (select private.is_paid_shop()))
  with check (shop_id = (select auth.uid()) and (select private.is_paid_shop()));
create policy "jobs: shop deletes own" on public.jobs for delete to authenticated
  using (shop_id = (select auth.uid()) and (select private.is_paid_shop()));
revoke all on public.jobs from anon;

create trigger jobs_touch before update on public.jobs for each row execute function public.touch_updated_at();

-- the price list key
alter table public.user_store drop constraint if exists user_store_key_check;
alter table public.user_store add constraint user_store_key_check
  check (key in ('layoutlab.bowlers', 'layoutlab.balls', 'xing.calib', 'xing.calibOil', 'layoutlab.mode', 'xing.shop', 'xing.services'));
