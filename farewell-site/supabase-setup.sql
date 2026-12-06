-- Paste this whole file into Supabase → SQL Editor → New query → Run.
-- It creates the guestbook table and lets anyone READ and ADD notes,
-- but nobody can edit or delete them from the website.

create table if not exists public.messages (
  id         bigint generated always as identity primary key,
  name       text not null check (char_length(name) between 1 and 40),
  message    text not null check (char_length(message) between 1 and 500),
  sticker    text default '💖' check (char_length(sticker) <= 8),
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

drop policy if exists "Anyone can read notes" on public.messages;
create policy "Anyone can read notes"
  on public.messages for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can add a note" on public.messages;
create policy "Anyone can add a note"
  on public.messages for insert
  to anon, authenticated
  with check (true);

grant select, insert on public.messages to anon, authenticated;
