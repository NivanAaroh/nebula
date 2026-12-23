create table public.nebula(user_id uuid primary key references auth.users on delete cascade, data jsonb not null);
alter table public.nebula enable row level security;
create policy own on public.nebula for all to authenticated using (auth.uid()=user_id) with check (auth.uid()=user_id);
grant select,insert,update,delete on public.nebula to authenticated;
