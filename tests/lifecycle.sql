-- Use only in a disposable database with schema.sql, phase2.sql, products.sql, catalogue.sql and location.sql loaded.
begin;
do $$
declare uid uuid:=gen_random_uuid(); cid uuid:=gen_random_uuid(); rid uuid:=gen_random_uuid(); lid uuid:=gen_random_uuid();
begin
 insert into auth.users(id) values(uid);
 insert into public.profiles(id,phone,name) values(uid,'6000000000','Test');
 insert into public.requests(id,user_id,client_id,artwork,city) values(rid,uid,cid,cid,'Mumbai');
 begin
  update public.requests set production='Processing' where id=rid;
  raise exception 'Expected rejection' using errcode='XX000';
 exception when raise_exception or check_violation then null; end;
 update public.requests set review='Under Review' where id=rid;
 update public.requests set review='Revision Required',reason='Bolder lettering' where id=rid;
 update public.requests set review='Awaiting Review',reason=null,artwork=gen_random_uuid() where id=rid;
 update public.requests set review='Accepted',amount=600,shipping=60 where id=rid;
 update public.requests set confirmed_at=now(),location_at=now() where id=rid;
 update public.requests set advance_at=now() where id=rid;
 update public.requests set production='Processing' where id=rid;
 update public.requests set production='Printing' where id=rid;
 update public.requests set production='Ready for dispatch' where id=rid;
 begin
  update public.requests set delivery='Dispatched' where id=rid;
  raise exception 'Expected rejection' using errcode='XX000';
 exception when raise_exception or check_violation then null; end;
 update public.requests set paid_at=now() where id=rid;
 update public.requests set delivery='Dispatched' where id=rid;
 update public.requests set delivery='Delivered' where id=rid;
 if not exists(select from public.requests where id=rid and payment='Fully Paid' and jsonb_array_length(versions)=2 and jsonb_array_length(history)=13) then raise exception 'Missing history'; end if;
 -- A product without a picture: details can be revised, then declined and reopened.
 insert into public.requests(id,user_id,client_id,product_type,product_options) values(lid,uid,lid,'SHOJI_LAMP','{"selected":"wave"}');
 update public.requests set review='Revision Required',reason='Pick a size' where id=lid;
 begin
  update public.requests set review='Awaiting Review',reason=null where id=lid;
  raise exception 'Expected rejection' using errcode='XX000';
 exception when raise_exception or check_violation then null; end;
 update public.requests set review='Awaiting Review',reason=null,submission=gen_random_uuid(),product_options='{"selected":"wave","size":"Small"}' where id=lid;
 begin
  update public.requests set review='Declined' where id=lid;
  raise exception 'Expected rejection' using errcode='XX000';
 exception when raise_exception or check_violation then null; end;
 update public.requests set review='Declined',reason='Too large for our printer' where id=lid;
 begin
  update public.requests set amount=900 where id=lid;
  raise exception 'Expected rejection' using errcode='XX000';
 exception when raise_exception or check_violation then null; end;
 update public.requests set review='Under Review',reason=null where id=lid;
 update public.requests set review='Accepted',amount=250 where id=lid;
 update public.requests set confirmed_at=now() where id=lid;
 begin
  update public.requests set location_at=now() where id=lid;
  raise exception 'Expected rejection' using errcode='XX000';
 exception when raise_exception or check_violation then null; end;
 update public.requests set city='Pune',location_at=now() where id=lid;
 if not exists(select from public.requests where id=lid and history->-1->>'text' like 'Pune%' and artwork is null and versions='[]' and history->0->>'text' like 'Request submitted%' and jsonb_array_length(history)=8) then raise exception 'Lamp history'; end if;
end $$;
rollback;
