
-- Enable RLS and basic policies (adjust to your auth model)
alter table donations enable row level security;
alter table volunteers enable row level security;
alter table users enable row level security;
alter table projects enable row level security;
alter table transactions enable row level security;
alter table admin_activity_log enable row level security;

create or replace function is_admin() returns boolean as $$
begin
  return exists(select 1 from users u where u.auth_uid = auth.uid() and u.role = 'admin');
end;
$$ language plpgsql security definer;

create policy donations_insert_authenticated on donations for insert using (auth.role() is not null) with check (true);
create policy donations_select_admin_or_owner on donations for select using (is_admin() or donor_user_id = (select id from users where auth_uid = auth.uid()));
create policy donations_update_admin on donations for update using (is_admin());
create policy volunteers_insert on volunteers for insert using (auth.role() is not null) with check (true);
create policy volunteers_select_admin_or_owner on volunteers for select using (is_admin() or user_id = (select id from users where auth_uid = auth.uid()));
create policy users_select_admin_or_self on users for select using (is_admin() or auth.uid() = auth_uid::text);
create policy projects_select_public on projects for select using (true);
create policy projects_insert_admin on projects for insert using (is_admin());
create policy transactions_admin_only on transactions for all using (is_admin());
create policy admin_log_admin_only on admin_activity_log for all using (is_admin());
