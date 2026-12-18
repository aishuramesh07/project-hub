create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

alter table public.profiles add column if not exists avatar_url text;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  start_date date,
  status text not null default 'Active',
  progress integer not null default 0 check (progress between 0 and 100),
  due_date date,
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.projects add column if not exists start_date date;
alter table public.projects add column if not exists progress integer not null default 0;

create table if not exists public.project_members (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'Member' check (role in ('Admin', 'Manager', 'Member')),
  created_at timestamptz not null default now(),
  unique (project_id, user_id)
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  title text not null,
  description text,
  assignee_id uuid references auth.users(id) on delete set null,
  priority text not null default 'Medium' check (priority in ('Low', 'Medium', 'High', 'Urgent')),
  due_date date,
  status text not null default 'Todo' check (status in ('Todo', 'In Progress', 'In Review', 'Done')),
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.tasks
  alter column created_by set default auth.uid();
alter table public.tasks add column if not exists description text;
alter table public.tasks drop constraint if exists tasks_status_check;
alter table public.tasks drop constraint if exists check_tasks_status_check;
update public.tasks set status = 'To Do' where status = 'Todo';
update public.tasks set status = 'In Progress' where status = 'In Review';
update public.tasks set status = 'Completed' where status = 'Done';
alter table public.tasks add constraint tasks_status_check
  check (status in ('To Do', 'In Progress', 'Completed'));

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz
);

alter table public.messages add column if not exists updated_at timestamptz;

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  task_id uuid references public.tasks(id) on delete cascade,
  title text not null,
  message text not null,
  link text,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do update
  set email = excluded.email,
      full_name = excluded.full_name,
      avatar_url = excluded.avatar_url;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.project_members enable row level security;
alter table public.tasks enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;

create or replace function public.is_project_member(p_project_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.project_members
    where project_id = p_project_id
      and user_id = auth.uid()
  );
$$;

create or replace function public.is_project_admin(p_project_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.project_members
    where project_id = p_project_id
      and user_id = auth.uid()
      and role = 'Admin'
  );
$$;

create or replace function public.is_project_manager(p_project_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.project_members
    where project_id = p_project_id
      and user_id = auth.uid()
      and role in ('Admin', 'Manager')
  );
$$;

create policy "Profiles are readable by authenticated users"
on public.profiles for select to authenticated using (true);

create policy "Users can insert their own profile"
on public.profiles for insert to authenticated with check (id = auth.uid());

create policy "Users can update their own profile"
on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "Project members can read projects"
on public.projects for select to authenticated
using (public.is_project_member(id));

create policy "Project creators can insert projects"
on public.projects for insert to authenticated with check (created_by = auth.uid());

drop policy if exists "Project admins can update projects" on public.projects;
create policy "Project admins can update projects"
on public.projects for update to authenticated
using (public.is_project_manager(id))
with check (public.is_project_manager(id));

create policy "Project admins and managers can delete projects"
on public.projects for delete to authenticated
using (public.is_project_manager(id));

create policy "Project members can read memberships"
on public.project_members for select to authenticated
using (public.is_project_member(project_id));

create policy "Project creators can add themselves as admin"
on public.project_members for insert to authenticated
with check (
  user_id = auth.uid()
  and role = 'Admin'
  and exists (
    select 1
    from public.projects
    where projects.id = project_members.project_id
      and projects.created_by = auth.uid()
  )
);

create policy "Project admins and managers can manage memberships"
on public.project_members for all to authenticated
using (public.is_project_manager(project_id))
with check (public.is_project_manager(project_id));

create policy "Project members can read tasks"
on public.tasks for select to authenticated
using (public.is_project_member(project_id));

create policy "Project members can manage tasks"
on public.tasks for all to authenticated
using (public.is_project_member(project_id))
with check (public.is_project_member(project_id));

create or replace function public.create_project(
  p_title text,
  p_description text default null,
  p_status text default 'Active',
  p_due_date date default null
)
returns public.projects
language plpgsql
security definer
set search_path = public
as $$
declare
  created public.projects;
begin
  insert into public.projects (title, description, status, due_date, created_by)
  values (p_title, p_description, p_status, p_due_date, auth.uid())
  returning * into created;

  insert into public.project_members (project_id, user_id, role)
  values (created.id, auth.uid(), 'Admin');

  return created;
end;
$$;

grant execute on function public.create_project(text, text, text, date) to authenticated;

insert into storage.buckets (id, name, public)
values ('project-files', 'project-files', false)
on conflict (id) do update set public = excluded.public;

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do update set public = excluded.public;

create policy "Project members can read project files"
on storage.objects for select to authenticated
using (
  bucket_id = 'project-files'
  and public.is_project_member(((storage.foldername(name))[1])::uuid)
);

create policy "Project members can upload project files"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'project-files'
  and public.is_project_member(((storage.foldername(name))[1])::uuid)
);

create policy "Project members can delete project files"
on storage.objects for delete to authenticated
using (
  bucket_id = 'project-files'
  and public.is_project_member(((storage.foldername(name))[1])::uuid)
);

drop policy if exists "Users can read avatars" on storage.objects;
create policy "Users can read avatars"
on storage.objects for select
using (bucket_id = 'avatars');

drop policy if exists "Users can upload own avatar" on storage.objects;
create policy "Users can upload own avatar"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'avatars'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Users can update own avatar" on storage.objects;
create policy "Users can update own avatar"
on storage.objects for update to authenticated
using (
  bucket_id = 'avatars'
  and (storage.foldername(name))[1] = auth.uid()::text
)
with check (
  bucket_id = 'avatars'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "Users can delete own avatar" on storage.objects;
create policy "Users can delete own avatar"
on storage.objects for delete to authenticated
using (
  bucket_id = 'avatars'
  and (storage.foldername(name))[1] = auth.uid()::text
);

do $$
begin
  alter publication supabase_realtime add table public.projects;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.project_members;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.tasks;
exception when duplicate_object then null;
end $$;

drop policy if exists "Project members can read messages" on public.messages;
create policy "Project members can read messages"
on public.messages for select to authenticated
using (public.is_project_member(project_id));

drop policy if exists "Project members can send messages" on public.messages;
create policy "Project members can send messages"
on public.messages for insert to authenticated
with check (
  sender_id = auth.uid()
  and public.is_project_member(project_id)
);

drop policy if exists "Users can edit own messages" on public.messages;
create policy "Users can edit own messages"
on public.messages for update to authenticated
using (sender_id = auth.uid())
with check (sender_id = auth.uid());

drop policy if exists "Users can delete own messages" on public.messages;
create policy "Users can delete own messages"
on public.messages for delete to authenticated
using (sender_id = auth.uid());

drop policy if exists "Users can read own notifications" on public.notifications;
create policy "Users can read own notifications"
on public.notifications for select to authenticated
using (user_id = auth.uid());

drop policy if exists "Users can update own notifications" on public.notifications;
create policy "Users can update own notifications"
on public.notifications for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create or replace function public.notify_task_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  recipient uuid;
  project_name text;
begin
  recipient := coalesce(new.assignee_id, null);
  if recipient is null then
    return new;
  end;

  select title into project_name from public.projects where id = new.project_id;

  if tg_op = 'INSERT' then
    insert into public.notifications (user_id, task_id, title, message, link)
    values (
      recipient,
      new.id,
      'Task assigned',
      'You were assigned to "' || new.title || '" in ' || coalesce(project_name, 'a project') || '.',
      '/tasks'
    );
    if new.due_date is not null then
      insert into public.notifications (user_id, task_id, title, message, link)
      values (
        recipient,
        new.id,
        'Deadline reminder',
        '"' || new.title || '" is due ' || to_char(new.due_date, 'Mon DD, YYYY') || '.',
        '/tasks'
      );
    end if;
  elsif tg_op = 'UPDATE'
    and (
      old.assignee_id is distinct from new.assignee_id
      or old.status is distinct from new.status
      or old.priority is distinct from new.priority
      or old.due_date is distinct from new.due_date
      or old.title is distinct from new.title
    ) then
    insert into public.notifications (user_id, task_id, title, message, link)
    values (
      recipient,
      new.id,
      'Task updated',
      '"' || new.title || '" was updated (' || new.status || ').',
      '/tasks'
    );
  end if;

  return new;
end;
$$;

drop trigger if exists on_task_notification on public.tasks;
create trigger on_task_notification
after insert or update on public.tasks
for each row execute function public.notify_task_change();

do $$
begin
  alter publication supabase_realtime add table public.messages;
exception when duplicate_object then null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.notifications;
exception when duplicate_object then null;
end $$;

create or replace function public.notify_project_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'UPDATE' then
    insert into public.notifications (user_id, title, message, link)
    select pm.user_id,
           'Project updated',
           '"' || new.title || '" was updated.',
           '/projects'
    from public.project_members pm
    where pm.project_id = new.id;
  end if;
  return new;
end;
$$;

drop trigger if exists on_project_notification on public.projects;
create trigger on_project_notification
after update on public.projects
for each row execute function public.notify_project_change();

create or replace function public.notify_member_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  project_title text;
begin
  if tg_op = 'INSERT' then
    select title into project_title from public.projects where id = new.project_id;
    insert into public.notifications (user_id, title, message, link)
    values (
      new.user_id,
      'New team member',
      'You were added to "' || coalesce(project_title, 'a project') || '" as ' || new.role || '.',
      '/team'
    );
  end if;
  return new;
end;
$$;

drop trigger if exists on_project_member_notification on public.project_members;
create trigger on_project_member_notification
after insert on public.project_members
for each row execute function public.notify_member_change();
