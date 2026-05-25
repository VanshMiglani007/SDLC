-- Enable UUID extension
create extension if not exists "uuid-ossp";

create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text,
  role text,
  created_at timestamptz default now()
);

create table if not exists projects (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users on delete cascade,
  name text not null,
  description text,
  category text,
  tech_stack text[],
  status text default 'active',
  created_at timestamptz default now()
);

create table if not exists project_files (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects on delete cascade,
  name text not null,
  path text not null,
  size integer,
  type text,
  created_at timestamptz default now()
);

create table if not exists ai_outputs (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects on delete cascade,
  type text not null,
  content text not null,
  created_at timestamptz default now()
);

create table if not exists reports (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects on delete cascade,
  name text,
  format text,
  created_at timestamptz default now()
);

create table if not exists activity_logs (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid references projects on delete cascade,
  message text not null,
  created_at timestamptz default now()
);

alter table profiles enable row level security;
alter table projects enable row level security;
alter table project_files enable row level security;
alter table ai_outputs enable row level security;
alter table reports enable row level security;
alter table activity_logs enable row level security;

create policy "Profiles are user-owned" on profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "Projects are user-owned" on projects
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Project files via project owner" on project_files
  for all using (
    auth.uid() = (select user_id from projects where projects.id = project_files.project_id)
  ) with check (
    auth.uid() = (select user_id from projects where projects.id = project_files.project_id)
  );

create policy "AI outputs via project owner" on ai_outputs
  for all using (
    auth.uid() = (select user_id from projects where projects.id = ai_outputs.project_id)
  ) with check (
    auth.uid() = (select user_id from projects where projects.id = ai_outputs.project_id)
  );

create policy "Reports via project owner" on reports
  for all using (
    auth.uid() = (select user_id from projects where projects.id = reports.project_id)
  ) with check (
    auth.uid() = (select user_id from projects where projects.id = reports.project_id)
  );

create policy "Activity logs via project owner" on activity_logs
  for all using (
    auth.uid() = (select user_id from projects where projects.id = activity_logs.project_id)
  ) with check (
    auth.uid() = (select user_id from projects where projects.id = activity_logs.project_id)
  );
