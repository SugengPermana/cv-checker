-- =============================================================================
-- AI CV Checker — Supabase Schema
-- Jalankan di Supabase SQL Editor (atau via supabase db push / migration).
-- Membutuhkan Auth aktif (auth.users).
-- =============================================================================

-- Extensions
create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- 1) Profiles (opsional, 1:1 dengan auth.users)
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- -----------------------------------------------------------------------------
-- 2) CV Check History — hasil Resume Checker
-- Menyimpan skor + full JSON hasil AI (struktur sama seperti fallback geminiPrompt)
-- -----------------------------------------------------------------------------
create table if not exists public.cv_check_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,

  -- Metadata file
  file_name text,
  file_type text,
  file_size_bytes integer,

  -- Skor ringkas (denormalized untuk query cepat / list history)
  overall_score integer check (overall_score is null or (overall_score >= 0 and overall_score <= 100)),
  ats_score integer check (ats_score is null or (ats_score >= 0 and ats_score <= 100)),
  summary text,

  -- Skor per kategori (opsional, untuk filter/dashboard)
  score_penulisan integer,
  score_format integer,
  score_konten integer,
  score_skill integer,
  score_gaya_bahasa integer,

  -- Full payload hasil analisis AI
  -- Bentuk: { overall_score, ats_score, summary, categories: { penulisan, format, ... } }
  result jsonb not null,

  -- Status proses
  status text not null default 'completed'
    check (status in ('pending', 'completed', 'failed')),
  error_message text,

  created_at timestamptz not null default now()
);

create index if not exists cv_check_history_user_id_idx
  on public.cv_check_history (user_id);

create index if not exists cv_check_history_created_at_idx
  on public.cv_check_history (created_at desc);

create index if not exists cv_check_history_overall_score_idx
  on public.cv_check_history (overall_score desc nulls last);

-- -----------------------------------------------------------------------------
-- 3) Finding Feedback — thumbs up/down per finding di halaman results
-- -----------------------------------------------------------------------------
create table if not exists public.finding_feedback (
  id uuid primary key default gen_random_uuid(),
  history_id uuid not null references public.cv_check_history (id) on delete cascade,
  user_id uuid references auth.users (id) on delete set null,
  finding_id text not null, -- e.g. 'penulisan-1', 'format-2'
  feedback text not null check (feedback in ('up', 'down')),
  created_at timestamptz not null default now(),
  unique (history_id, finding_id, user_id)
);

create index if not exists finding_feedback_history_id_idx
  on public.finding_feedback (history_id);

-- -----------------------------------------------------------------------------
-- 4) Resume Builder Drafts — untuk fitur Resume Builder (coming soon)
-- -----------------------------------------------------------------------------
create table if not exists public.resume_drafts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null default 'Untitled Resume',
  template_key text, -- e.g. 'ats-clean', 'modern'
  -- Struktur bebas: personal_info, experience[], education[], skills[], summary, dll.
  content jsonb not null default '{}'::jsonb,
  status text not null default 'draft'
    check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists resume_drafts_user_id_idx
  on public.resume_drafts (user_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists resume_drafts_set_updated_at on public.resume_drafts;
create trigger resume_drafts_set_updated_at
  before update on public.resume_drafts
  for each row execute function public.set_updated_at();

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 5) Unified activity / history feed (view)
-- Memudahkan UI "History" menampilkan checker + builder dalam satu list
-- -----------------------------------------------------------------------------
create or replace view public.user_activity_history as
select
  h.id,
  h.user_id,
  'cv_check'::text as activity_type,
  coalesce(h.file_name, 'CV Check') as title,
  h.overall_score,
  h.ats_score,
  h.status,
  h.created_at as activity_at
from public.cv_check_history h
union all
select
  d.id,
  d.user_id,
  'resume_draft'::text as activity_type,
  d.title,
  null::integer as overall_score,
  null::integer as ats_score,
  d.status,
  d.updated_at as activity_at
from public.resume_drafts d;

-- -----------------------------------------------------------------------------
-- 6) Row Level Security
-- -----------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.cv_check_history enable row level security;
alter table public.finding_feedback enable row level security;
alter table public.resume_drafts enable row level security;

-- Profiles: user hanya lihat/edit profil sendiri
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id);

-- CV Check History: user kelola history sendiri
drop policy if exists "cv_history_select_own" on public.cv_check_history;
create policy "cv_history_select_own"
  on public.cv_check_history for select
  using (auth.uid() = user_id);

drop policy if exists "cv_history_insert_own" on public.cv_check_history;
create policy "cv_history_insert_own"
  on public.cv_check_history for insert
  with check (auth.uid() = user_id);

drop policy if exists "cv_history_delete_own" on public.cv_check_history;
create policy "cv_history_delete_own"
  on public.cv_check_history for delete
  using (auth.uid() = user_id);

-- Finding feedback
drop policy if exists "feedback_select_own" on public.finding_feedback;
create policy "feedback_select_own"
  on public.finding_feedback for select
  using (auth.uid() = user_id);

drop policy if exists "feedback_insert_own" on public.finding_feedback;
create policy "feedback_insert_own"
  on public.finding_feedback for insert
  with check (auth.uid() = user_id);

drop policy if exists "feedback_update_own" on public.finding_feedback;
create policy "feedback_update_own"
  on public.finding_feedback for update
  using (auth.uid() = user_id);

-- Resume drafts
drop policy if exists "drafts_select_own" on public.resume_drafts;
create policy "drafts_select_own"
  on public.resume_drafts for select
  using (auth.uid() = user_id);

drop policy if exists "drafts_insert_own" on public.resume_drafts;
create policy "drafts_insert_own"
  on public.resume_drafts for insert
  with check (auth.uid() = user_id);

drop policy if exists "drafts_update_own" on public.resume_drafts;
create policy "drafts_update_own"
  on public.resume_drafts for update
  using (auth.uid() = user_id);

drop policy if exists "drafts_delete_own" on public.resume_drafts;
create policy "drafts_delete_own"
  on public.resume_drafts for delete
  using (auth.uid() = user_id);

-- -----------------------------------------------------------------------------
-- Contoh insert history (setelah auth):
-- insert into public.cv_check_history (
--   user_id, file_name, file_type, overall_score, ats_score, summary, result,
--   score_penulisan, score_format, score_konten, score_skill, score_gaya_bahasa
-- ) values (
--   auth.uid(),
--   'cv-saya.pdf',
--   'application/pdf',
--   83, 86,
--   'Ringkasan singkat...',
--   '{"overall_score":83,"ats_score":86,"summary":"...","categories":{}}'::jsonb,
--   79, 92, 85, 88, 76
-- );
-- =============================================================================
