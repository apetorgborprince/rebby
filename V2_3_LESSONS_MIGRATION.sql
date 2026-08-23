-- REBECCA LMS V2.3 — LESSONS MIGRATION
-- SAFE: creates only the new lessons table and its policies/index.
-- Run this ONCE in Supabase SQL Editor before using Lesson authoring.

create table if not exists public.lessons (
    id uuid primary key default gen_random_uuid(),
    module_id uuid not null references public.modules(id) on delete cascade,
    title text not null,
    lesson_type text not null default 'lesson'
      check (lesson_type in ('lesson','practical','activity','job_aid','video')),
    position integer not null default 1,
    duration text,
    objectives text,
    content text not null default '',
    resource_url text,
    status text not null default 'Published'
      check (status in ('Draft','Published','Archived')),
    created_at timestamptz not null default now()
);

alter table public.lessons enable row level security;

drop policy if exists "Authenticated users view published lessons" on public.lessons;
create policy "Authenticated users view published lessons"
on public.lessons for select to authenticated
using (
  status = 'Published'
  or public.current_user_role() in ('admin','teacher')
);

drop policy if exists "Admins manage lessons" on public.lessons;
create policy "Admins manage lessons"
on public.lessons for all to authenticated
using (public.current_user_role() = 'admin')
with check (public.current_user_role() = 'admin');

create index if not exists idx_lessons_module
on public.lessons(module_id, position);
