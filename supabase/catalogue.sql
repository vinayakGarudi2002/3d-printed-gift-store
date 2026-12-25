-- Apply once after products.sql. Lets the site sell any product in
-- functions/_shared/catalogue.js, accept requests without a picture and
-- decline a request with a reason. Existing requests are kept as they are.
begin;
alter table public.requests
 drop constraint requests_product_type_check,
 add constraint product_code check(product_type ~ '^[A-Z][A-Z0-9_]{1,39}$'),
 drop constraint valid_price,
 add constraint valid_price check(amount is null or (amount>0 and (product_type<>'STORY_CIRCLE' or amount>=500) and amount<'Infinity' and review='Accepted')),
 drop constraint requests_review_check,
 add constraint requests_review_check check(review in ('Awaiting Review','Under Review','Accepted','Revision Required','Declined')),
 drop constraint explanation,
 add constraint explanation check((review in ('Revision Required','Declined') and nullif(trim(reason),'') is not null) or (review not in ('Revision Required','Declined') and reason is null)),
 alter artwork drop not null,
 -- The key of the latest submission, so a retry never saves twice.
 add column submission uuid;
create or replace function public.record_history() returns trigger language plpgsql set search_path='' as $$
declare event text; stamp timestamptz:=clock_timestamp();
begin
 if tg_op='INSERT' then
  if new.review<>'Awaiting Review' or (new.artwork is not null and new.artwork<>new.client_id) or new.cancelled is not null then raise exception 'Invalid submission'; end if;
  new.submission:=new.client_id;
  new.history:='[]'; new.versions:='[]';
  event:=case when new.artwork is null then 'Request' else 'Artwork' end||' submitted · Awaiting Review';
 else
  if (old.id,old.reference,old.user_id,old.client_id,old.created_at,old.theme,old.product_type) is distinct from (new.id,new.reference,new.user_id,new.client_id,new.created_at,new.theme,new.product_type)
   or old.cancelled is not null or old.delivery='Delivered' then raise exception 'Closed or immutable story'; end if;
  new.history:=old.history; new.versions:=old.versions;
  if (new.artwork,new.submission,new.product_options) is distinct from (old.artwork,old.submission,old.product_options) then
   if old.review<>'Revision Required' or new.review<>'Awaiting Review' or new.artwork is null and old.artwork is not null
    or (new.artwork is distinct from old.artwork and old.versions @> jsonb_build_array(jsonb_build_object('id',new.artwork))) then raise exception 'Invalid revision'; end if;
  elsif new.review<>old.review and not ((old.review in ('Awaiting Review','Declined') and new.review='Under Review') or (old.review in ('Awaiting Review','Under Review') and new.review in ('Accepted','Revision Required','Declined')) or (old.review='Revision Required' and new.review='Declined')) then raise exception 'Invalid review'; end if;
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
    case when new.artwork is distinct from old.artwork then 'Revised artwork submitted' when (new.submission,new.product_options) is distinct from (old.submission,old.product_options) then 'Updated details submitted' end,
    case when new.review<>old.review or new.reason is distinct from old.reason then concat_ws(' — ',case new.review when 'Declined' then 'Not possible' else new.review end,new.reason) end,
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
 if new.artwork is not null and (tg_op='INSERT' or new.artwork is distinct from old.artwork) then
  new.versions:=new.versions||jsonb_build_object('id',new.artwork,'at',stamp);
 end if;
 if length(event)>0 then new.history:=new.history||jsonb_build_object('at',stamp,'text',event); end if;
 return new;
end; $$;
commit;
