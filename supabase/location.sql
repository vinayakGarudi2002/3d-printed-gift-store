-- Apply once after catalogue.sql. Customers no longer pick a district when they
-- order. The owner saves it when the delivery location is agreed on WhatsApp.
begin;
alter table public.requests
 alter city drop not null,
 add constraint located check(location_at is null or city is not null);
-- Note a district in the history also when there was none before.
do $$
declare old text:=pg_get_functiondef('public.record_history'::regproc);
 new text:=replace(old,'when new.city<>old.city then new.city','when new.city is distinct from old.city then new.city');
begin
 if new=old then raise exception 'record_history has changed'; end if;
 execute new;
end $$;
commit;
