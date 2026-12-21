-- Additive Learnly persistence. Does not drop, rename, or rewrite existing tables.
-- Apply with the Supabase CLI or SQL editor. Do not run destructive follow-ups.

alter table public.children
  add column if not exists languages text[] not null default '{}',
  add column if not exists goals text not null default '',
  add column if not exists notes text not null default '';

create table if not exists public.child_profiles (
  child_id uuid primary key references public.children(id) on delete cascade,
  parent_id uuid not null references auth.users(id) on delete cascade,
  experience text not null default '',
  learning_styles text[] not null default '{}',
  subjects text[] not null default '{}',
  expectations text not null default '',
  support_areas text[] not null default '{}',
  available_minutes integer,
  preferred_days text[] not null default '{}',
  materials text[] not null default '{}',
  involvement text not null default '',
  onboarding_complete boolean not null default false,
  learning_profile jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.learning_paths (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  summary text not null default '',
  status text not null default 'draft' check (status in ('draft', 'approved')),
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.plan_items (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references auth.users(id) on delete cascade,
  activity_id text not null,
  day smallint not null check (day between 0 and 6),
  status text not null default 'Planned' check (status in ('Planned', 'Completed', 'Postponed', 'Skipped')),
  note text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.learning_events (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  subject text not null default '',
  note text not null default '',
  happened_on date not null default current_date,
  kind text not null default 'Activity',
  created_at timestamptz not null default now()
);

create table if not exists public.ai_recommendations (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references auth.users(id) on delete cascade,
  activity_id text not null,
  title text not null,
  why text not null default '',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'applied')),
  created_at timestamptz not null default now()
);

create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.generated_activities (
  id uuid primary key default gen_random_uuid(),
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  subject text not null default 'Learning',
  description text not null default '',
  language text not null default 'English',
  instructions text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.assessment_records (
  id uuid primary key,
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references auth.users(id) on delete cascade,
  payload jsonb not null,
  created_at timestamptz not null default now()
);

create table if not exists public.assessment_attempts (
  id uuid primary key,
  child_id uuid not null references public.children(id) on delete cascade,
  parent_id uuid not null references auth.users(id) on delete cascade,
  test_id text not null,
  payload jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists child_profiles_parent_idx on public.child_profiles (parent_id);
create index if not exists learning_paths_child_idx on public.learning_paths (child_id, parent_id);
create index if not exists plan_items_child_idx on public.plan_items (child_id, parent_id);
create index if not exists learning_events_child_idx on public.learning_events (child_id, parent_id);
create index if not exists ai_recommendations_child_idx on public.ai_recommendations (child_id, parent_id);
create index if not exists ai_messages_child_idx on public.ai_messages (child_id, parent_id);
create index if not exists generated_activities_child_idx on public.generated_activities (child_id, parent_id);

create or replace function public.owns_child(cid uuid)
returns boolean
language sql
stable
security invoker
set search_path = public
as $$
  select exists (
    select 1 from public.children
    where id = cid and parent_id = (select auth.uid())
  );
$$;

revoke all on function public.owns_child(uuid) from public;
grant execute on function public.owns_child(uuid) to authenticated;

do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'child_profiles',
    'learning_paths',
    'plan_items',
    'learning_events',
    'ai_recommendations',
    'ai_messages',
    'generated_activities',
    'assessment_records',
    'assessment_attempts'
  ]
  loop
    execute format('alter table public.%I enable row level security', tbl);
    execute format('drop policy if exists %I on public.%I', tbl || '_select', tbl);
    execute format('drop policy if exists %I on public.%I', tbl || '_insert', tbl);
    execute format('drop policy if exists %I on public.%I', tbl || '_update', tbl);
    execute format('drop policy if exists %I on public.%I', tbl || '_delete', tbl);
    execute format(
      'create policy %I on public.%I for select to authenticated using (parent_id = (select auth.uid()) and public.owns_child(child_id))',
      tbl || '_select', tbl
    );
    execute format(
      'create policy %I on public.%I for insert to authenticated with check (parent_id = (select auth.uid()) and public.owns_child(child_id))',
      tbl || '_insert', tbl
    );
    execute format(
      'create policy %I on public.%I for update to authenticated using (parent_id = (select auth.uid()) and public.owns_child(child_id)) with check (parent_id = (select auth.uid()) and public.owns_child(child_id))',
      tbl || '_update', tbl
    );
    execute format(
      'create policy %I on public.%I for delete to authenticated using (parent_id = (select auth.uid()) and public.owns_child(child_id))',
      tbl || '_delete', tbl
    );
  end loop;
end $$;
