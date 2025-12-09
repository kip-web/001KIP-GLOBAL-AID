
create or replace function on_donation_succeeded() returns trigger as $$
begin
  if (TG_OP = 'INSERT' and NEW.status = 'succeeded') or (TG_OP = 'UPDATE' and NEW.status = 'succeeded' and OLD.status <> 'succeeded') then
    update impact_counters set total_donations = total_donations + COALESCE(NEW.amount,0), updated_at = now() where id = 'singleton';
  end if;
  return NEW;
end;
$$ language plpgsql;

create trigger trg_donation_update after insert or update on donations for each row execute function on_donation_succeeded();
