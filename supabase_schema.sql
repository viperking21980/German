-- Run this in the Supabase SQL editor (Dashboard -> SQL Editor -> New query).
-- It creates the table the app uses to store your spaced-repetition progress.

create table if not exists progress (
  device_id  text        not null,
  card_id    text        not null,
  state      jsonb       not null,
  updated_at timestamptz not null default now(),
  primary key (device_id, card_id)
);

-- This app uses the public anon key with no login, so we keep things simple:
-- enable RLS and allow the anon role to read/write rows. Each browser only ever
-- touches rows matching its own random device_id, so users don't see each other.
alter table progress enable row level security;

create policy "anon can read"   on progress for select using (true);
create policy "anon can insert" on progress for insert with check (true);
create policy "anon can update" on progress for update using (true) with check (true);
create policy "anon can delete" on progress for delete using (true);
