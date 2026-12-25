create table admins (email text primary key);
insert into admins values ('abdullahalrafi.ustc@gmail.com');

create table site (id int primary key check (id = 1), content jsonb not null default '{}', updated_at timestamptz default now());
insert into site (id) values (1);

alter table admins enable row level security;
alter table site enable row level security;

grant select on site to anon, authenticated;
grant update on site to authenticated;
grant select on admins to authenticated;

create policy "see own admin row" on admins for select to authenticated using (email = auth.jwt() ->> 'email');
create policy "anyone reads site" on site for select using (true);
create policy "admins edit site" on site for update to authenticated
  using (exists (select 1 from admins where email = auth.jwt() ->> 'email'))
  with check (exists (select 1 from admins where email = auth.jwt() ->> 'email'));
