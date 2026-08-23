-- Rebecca Science LMS production database schema
-- Run this in Supabase SQL Editor after creating a Supabase project.
create extension if not exists pgcrypto;

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text unique,
  role text not null check (role in ('admin','teacher','learner')) default 'learner',
  class_name text,
  status text not null default 'Active',
  created_at timestamptz not null default now()
);

create table if not exists courses (
  id text primary key,
  title text not null,
  subject text not null,
  level text,
  description text,
  duration text,
  status text not null default 'Draft',
  created_at timestamptz not null default now()
);

create table if not exists modules (
  id uuid primary key default gen_random_uuid(),
  course_id text references courses(id) on delete cascade,
  module_code text not null,
  title text not null,
  position integer not null,
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists enrollments (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid references profiles(id) on delete cascade,
  course_id text references courses(id) on delete cascade,
  progress numeric not null default 0,
  score numeric not null default 0,
  status text not null default 'Not Started',
  enrolled_at timestamptz not null default now(),
  unique(learner_id,course_id)
);

create table if not exists assessment_attempts (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid references profiles(id) on delete cascade,
  course_id text references courses(id) on delete cascade,
  assessment_code text not null,
  score numeric not null,
  answers jsonb,
  attempted_at timestamptz not null default now()
);

create table if not exists activity_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete set null,
  course_id text references courses(id) on delete set null,
  event_type text not null,
  metadata jsonb,
  created_at timestamptz not null default now()
);

insert into courses(id,title,subject,level,description,duration,status) values
('SCI101','Integrated Science Active-Mastery Cycle','Integrated Science','Form Two','Application-focused science learning through diagnosis, modelling, practical inquiry, formative assessment and independent transfer.','6-week programme','Published'),
('SCI102','Scientific Measurement & Reasoning','Integrated Science','Form Two','Build measurement, evidence interpretation and scientific explanation skills.','2 weeks','Published'),
('SCI103','Practical Investigation Skills','Integrated Science','Form Two','Observe, predict, measure, record, analyse and conclude using low-cost practical activities.','3 weeks','Draft')
on conflict (id) do nothing;

alter table profiles enable row level security;
alter table courses enable row level security;
alter table modules enable row level security;
alter table enrollments enable row level security;
alter table assessment_attempts enable row level security;
alter table activity_events enable row level security;

-- NOTE: Production policies should be added according to the school's exact role model.
-- Never rely on browser-only role checks for security.
