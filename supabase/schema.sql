-- Shared reflections table for Slide 5 (H1 Baseline) & Slide 7 (7-Org 2030 Role Puzzle)
-- Run this in your Supabase SQL Editor to enable live multi-participant reflections.

create table if not exists public.deck_reflections (
  id uuid primary key default gen_random_uuid(),
  card_key text not null,
  nickname text not null,
  organization text not null,
  content text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_deck_reflections_card_key_created
  on public.deck_reflections (card_key, created_at desc);

alter table public.deck_reflections enable row level security;

create policy "Anyone can read deck reflections"
  on public.deck_reflections
  for select
  using (true);

create policy "Anyone can insert deck reflections"
  on public.deck_reflections
  for insert
  with check (char_length(trim(content)) > 0 and char_length(trim(nickname)) > 0);

-- Live participant presence table for Facilitator Roster view
create table if not exists public.deck_participants (
  session_id text primary key,
  nickname text not null,
  organization text not null,
  last_seen timestamptz not null default now()
);

create index if not exists idx_deck_participants_last_seen
  on public.deck_participants (last_seen desc);

alter table public.deck_participants enable row level security;

create policy "Anyone can read deck participants"
  on public.deck_participants
  for select
  using (true);

create policy "Anyone can upsert deck participants"
  on public.deck_participants
  for insert
  with check (char_length(trim(nickname)) > 0);

create policy "Anyone can update deck participants"
  on public.deck_participants
  for update
  using (true)
  with check (char_length(trim(nickname)) > 0);

-- Live slide sync state (Facilitator broadcasts current_slide, participants follow automatically)
create table if not exists public.deck_state (
  id text primary key default 'main',
  current_slide int not null default 1 check (current_slide between 1 and 9),
  updated_at timestamptz not null default now()
);

insert into public.deck_state (id, current_slide)
values ('main', 1)
on conflict (id) do nothing;

alter table public.deck_state enable row level security;

create policy "Anyone can read deck state"
  on public.deck_state
  for select
  using (true);

create policy "Anyone can insert deck state"
  on public.deck_state
  for insert
  with check (current_slide between 1 and 9);

create policy "Anyone can update deck state"
  on public.deck_state
  for update
  using (true)
  with check (current_slide between 1 and 9);


