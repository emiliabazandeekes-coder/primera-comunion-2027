-- Primera Comunión 2027 — esquema inicial.
-- Ejecutar en Supabase SQL Editor DESPUÉS de revisar políticas y responsables.
create extension if not exists pgcrypto;

create type public.app_role as enum ('parent','catechist','coordinator','admin');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role public.app_role not null default 'parent',
  created_at timestamptz not null default now()
);

create table public.students (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  birth_date date,
  group_name text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.parent_students (
  parent_id uuid not null references public.profiles(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  relationship text,
  primary key(parent_id,student_id)
);

create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  session_date date not null,
  status text not null check(status in ('present','absent','late','excused')),
  note text,
  recorded_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  unique(student_id,session_date)
);

create table public.evaluations (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  title text not null,
  score numeric(5,2),
  max_score numeric(5,2),
  feedback text,
  evaluated_at date not null default current_date,
  recorded_by uuid references public.profiles(id)
);

create table public.sessions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  location text,
  published boolean not null default false
);

create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  published boolean not null default false,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  storage_path text not null,
  published boolean not null default false,
  consent_confirmed boolean not null default false,
  created_at timestamptz not null default now()
);

-- Helper: verify whether the current user is linked to a student.
create or replace function public.is_parent_of(target_student uuid)
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.parent_students ps where ps.parent_id=auth.uid() and ps.student_id=target_student); $$;

create or replace function public.has_staff_role()
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.profiles p where p.id=auth.uid() and p.role in ('catechist','coordinator','admin')); $$;

alter table public.profiles enable row level security;
alter table public.students enable row level security;
alter table public.parent_students enable row level security;
alter table public.attendance enable row level security;
alter table public.evaluations enable row level security;
alter table public.sessions enable row level security;
alter table public.announcements enable row level security;
alter table public.gallery_items enable row level security;

create policy "profile self or staff read" on public.profiles for select using (id=auth.uid() or public.has_staff_role());
create policy "profile self update limited" on public.profiles for update using (id=auth.uid()) with check (id=auth.uid());
create policy "staff manage profiles" on public.profiles for all using (public.has_staff_role()) with check (public.has_staff_role());

create policy "parents see linked students; staff see all" on public.students for select using (public.is_parent_of(id) or public.has_staff_role());
create policy "staff manage students" on public.students for all using (public.has_staff_role()) with check (public.has_staff_role());

create policy "parents see own links; staff see all" on public.parent_students for select using (parent_id=auth.uid() or public.has_staff_role());
create policy "staff manage links" on public.parent_students for all using (public.has_staff_role()) with check (public.has_staff_role());

create policy "parent or staff read attendance" on public.attendance for select using (public.is_parent_of(student_id) or public.has_staff_role());
create policy "staff manage attendance" on public.attendance for all using (public.has_staff_role()) with check (public.has_staff_role());

create policy "parent or staff read evaluations" on public.evaluations for select using (public.is_parent_of(student_id) or public.has_staff_role());
create policy "staff manage evaluations" on public.evaluations for all using (public.has_staff_role()) with check (public.has_staff_role());

create policy "published sessions or staff" on public.sessions for select using (published or public.has_staff_role());
create policy "staff manage sessions" on public.sessions for all using (public.has_staff_role()) with check (public.has_staff_role());

create policy "published announcements or staff" on public.announcements for select using (published or public.has_staff_role());
create policy "staff manage announcements" on public.announcements for all using (public.has_staff_role()) with check (public.has_staff_role());

create policy "published consented gallery or staff" on public.gallery_items for select using ((published and consent_confirmed) or public.has_staff_role());
create policy "staff manage gallery" on public.gallery_items for all using (public.has_staff_role()) with check (public.has_staff_role());

-- IMPORTANT: staff roles must be assigned by a trusted administrator, never by public signup.
-- For real deployment, add audit logging, password reset, account invitation,
-- storage bucket policies, consent workflow and tested role-change controls.
