-- ALMA agent system: the agents write proposals here, Chen approves or rejects them at /agents.
-- Re-runnable. After running, add the owner once (not committed, it holds a private email):
--   insert into public.agent_admins(email) values ('YOUR-LOGIN-EMAIL') on conflict do nothing;

create table if not exists public.agent_admins (
  email text primary key
);

create table if not exists public.agent_tasks (
  id bigint generated always as identity primary key,
  agent text not null check (agent in ('ceo','finance','marketing','procurement','development','analytics','quality')),
  title text not null,
  summary text not null,
  details text,                         -- markdown: the full draft / research / plan
  kind text not null default 'draft' check (kind in ('draft','research','action','spend')),
  cost_ils int,                         -- money it would spend if approved (null = free)
  priority smallint not null default 2 check (priority between 1 and 3),  -- 1 = urgent
  status text not null default 'pending' check (status in ('pending','approved','rejected','changes','done')),
  owner_note text,                      -- Chen's note when deciding
  result text,                          -- what the agent did after approval
  files text[] default '{}',            -- project files the task produced
  qa text,                              -- quality agent's check before it reaches Chen
  created_at timestamptz not null default now(),
  decided_at timestamptz,
  done_at timestamptz
);
create index if not exists agent_tasks_status_idx on public.agent_tasks(status, created_at desc);

create table if not exists public.agent_runs (
  id bigint generated always as identity primary key,
  ran_at timestamptz not null default now(),
  brief text not null                   -- CEO agent's daily brief (markdown)
);

alter table public.agent_admins enable row level security;
alter table public.agent_tasks enable row level security;
alter table public.agent_runs enable row level security;

create or replace function public.is_agent_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.agent_admins a where lower(a.email) = lower(coalesce(auth.jwt()->>'email','')));
$$;

drop policy if exists "admin reads tasks" on public.agent_tasks;
create policy "admin reads tasks" on public.agent_tasks for select using (public.is_agent_admin());
drop policy if exists "admin reads runs" on public.agent_runs;
create policy "admin reads runs" on public.agent_runs for select using (public.is_agent_admin());
drop policy if exists "admin reads self" on public.agent_admins;
create policy "admin reads self" on public.agent_admins for select using (public.is_agent_admin());

-- the only write the site can do: Chen's decision on a task
create or replace function public.decide_task(task_id bigint, decision text, note text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  if not public.is_agent_admin() then raise exception 'not allowed'; end if;
  if decision not in ('approved','rejected','changes','pending') then raise exception 'bad decision'; end if;
  update public.agent_tasks
     set status = decision, owner_note = nullif(trim(note),''), decided_at = case when decision = 'pending' then null else now() end
   where id = task_id and status <> 'done';
end $$;
revoke all on function public.decide_task(bigint,text,text) from public, anon;
grant execute on function public.decide_task(bigint,text,text) to authenticated;
grant execute on function public.is_agent_admin() to authenticated;
