begin;
do $$ begin if exists(select from public.requests) then raise exception 'Map legacy orders first'; end if; end $$;
alter table public.profiles add column phone_verified_at timestamptz,
 add constraint mobile_format check(phone ~ '^[6-9][0-9]{9}$');
alter table public.sessions alter expires set default now()+interval '14 days';
create table public.themes(id text primary key, title text not null);
insert into public.themes values ('passion','The Passion Circle'),('together','Better Together'),('world','My Little World');
alter table public.themes enable row level security;
revoke all on public.themes from public,anon,authenticated;
grant select on public.themes to service_role;
alter table public.requests
 drop constraint requests_payment_check, drop constraint requests_production_check,
 drop constraint requests_delivery_check, drop constraint requests_quote_check,
 add column theme text references public.themes,
 add column reference text unique not null default 'K-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,12)),
 add column review text not null default 'Awaiting Review' check(review in ('Awaiting Review','Under Review','Accepted','Revision Required')),
 add column reason text,
 add column versions jsonb not null default '[]',
 add column artwork uuid not null,
 add column shipping numeric(10,2) not null default 0 check(shipping>=0 and shipping<'Infinity'),
 add column confirmed_at timestamptz,
 add column location_at timestamptz,
 add column advance_at timestamptz,
 add column paid_at timestamptz,
 add column cancelled text,
 alter quote set default 'Pending',
 alter payment set default 'Awaiting quote',
 add constraint valid_price check(amount is null or (amount>=500 and amount<'Infinity' and review='Accepted')),
 add constraint valid_confirmation check((confirmed_at is null and location_at is null) or amount is not null),
 add constraint valid_advance check(advance_at is null or (confirmed_at is not null and location_at is not null)),
 add constraint valid_paid check(paid_at is null or advance_at is not null),
 add constraint valid_production check(production in ('Not started','Processing','Printing','Ready for dispatch') and (production='Not started' or advance_at is not null)),
 add constraint valid_delivery check(delivery in ('Not dispatched','Dispatched','Delivered') and (delivery='Not dispatched' or (paid_at is not null and production='Ready for dispatch'))),
 add constraint explanation check((review='Revision Required' and nullif(trim(reason),'') is not null) or (review<>'Revision Required' and reason is null)),
 add constraint cancellation_reason check(cancelled is null or length(trim(cancelled))>0);
create or replace function public.record_history() returns trigger language plpgsql set search_path='' as $$
declare event text; stamp timestamptz:=clock_timestamp();
begin
 if tg_op='INSERT' then
  if new.review<>'Awaiting Review' or new.artwork<>new.client_id or new.cancelled is not null then raise exception 'Invalid submission'; end if;
  new.history:='[]'; new.versions:='[]';
  event:='Artwork submitted · Awaiting Review';
 else
  if (old.id,old.reference,old.user_id,old.client_id,old.created_at,old.theme) is distinct from (new.id,new.reference,new.user_id,new.client_id,new.created_at,new.theme)
   or old.cancelled is not null or old.delivery='Delivered' then raise exception 'Closed or immutable story'; end if;
  new.history:=old.history; new.versions:=old.versions;
  if new.artwork<>old.artwork then
   if old.review<>'Revision Required' or new.review<>'Awaiting Review' or old.versions @> jsonb_build_array(jsonb_build_object('id',new.artwork)) then raise exception 'Invalid revision'; end if;
  elsif new.review<>old.review and not ((old.review='Awaiting Review' and new.review='Under Review') or (old.review in ('Awaiting Review','Under Review') and new.review in ('Accepted','Revision Required'))) then raise exception 'Invalid review'; end if;
  if (old.confirmed_at is not null and (new.confirmed_at,new.amount,new.shipping) is distinct from (old.confirmed_at,old.amount,old.shipping))
   or (old.location_at is not null and (new.location_at,new.city) is distinct from (old.location_at,old.city))
   or (old.advance_at is not null and new.advance_at is distinct from old.advance_at)
   or (old.paid_at is not null and new.paid_at is distinct from old.paid_at)
   or (new.advance_at is not null and (old.confirmed_at is null or old.location_at is null))
   or (new.paid_at is not null and old.advance_at is null)
   or (new.confirmed_at is not null and (old.amount is null or (new.amount,new.shipping) is distinct from (old.amount,old.shipping)))
   then raise exception 'Check quotation, confirmations and verified payments'; end if;
  if new.production<>old.production and (old.advance_at is null or (old.production,new.production) not in (('Not started','Processing'),('Processing','Printing'),('Printing','Ready for dispatch'))) then raise exception 'Verify advance and follow production stages'; end if;
  if new.delivery<>old.delivery and (old.paid_at is null or old.production<>'Ready for dispatch' or (old.delivery,new.delivery) not in (('Not dispatched','Dispatched'),('Dispatched','Delivered'))) then raise exception 'Verify balance and follow delivery stages'; end if;
  event:=concat_ws(' · ',
    case when new.artwork<>old.artwork then 'Revised artwork submitted' end,
    case when new.review<>old.review or new.reason is distinct from old.reason then concat_ws(' — ',new.review,new.reason) end,
    case when (new.amount,new.shipping) is distinct from (old.amount,old.shipping) then coalesce('Quotation available ₹'||(new.amount+new.shipping),'Quote withdrawn') end,
    case when new.city<>old.city then new.city end,
    case when new.confirmed_at is distinct from old.confirmed_at then 'Quote confirmed' end,
    case when new.location_at is distinct from old.location_at then 'Delivery location confirmed' end,
    case when new.advance_at is distinct from old.advance_at then 'Advance verified ₹'||ceil((new.amount+new.shipping)*50)/100 end,
    case when new.paid_at is distinct from old.paid_at then 'Balance verified · Fully Paid' end,
    case when new.production<>old.production then new.production end,
    case when new.delivery<>old.delivery then new.delivery end);
  if new.cancelled is not null then
   if event<>'' then raise exception 'Cancel separately'; end if;
   event:='Cancelled — '||new.cancelled;
  end if;
 end if;
 new.quote:=case when new.confirmed_at is not null then 'Confirmed' when new.amount is not null then 'Available' else 'Pending' end;
 new.payment:=case when new.paid_at is not null then 'Fully Paid' when new.advance_at is not null then 'Advance paid' when new.location_at is not null and new.confirmed_at is not null then 'Awaiting advance' when new.amount is not null then 'Awaiting confirmation' else 'Awaiting quote' end;
 if tg_op='INSERT' or new.artwork<>old.artwork then
  new.versions:=new.versions||jsonb_build_object('id',new.artwork,'at',stamp);
 end if;
 if length(event)>0 then new.history:=new.history||jsonb_build_object('at',stamp,'text',event); end if;
 return new;
end; $$;
update storage.buckets set allowed_mime_types=array['image/webp','image/jpeg','image/png'] where id='designs';
commit;
