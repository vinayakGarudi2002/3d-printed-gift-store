begin;
create table public.profiles (
 id uuid primary key references auth.users,
 phone text unique not null,
 name text not null check(length(trim(name)) between 1 and 40)
);
create table public.sessions (
 key text primary key, user_id uuid not null references public.profiles,
 expires timestamptz not null default now()+interval '24 hours'
);
create table public.attempts (key text primary key, hits integer not null, expires timestamptz not null);
create function public.consume_attempt(bucket_key text,capacity integer,seconds integer)
returns boolean language plpgsql set search_path='' as $$
declare n integer;
begin
 delete from public.attempts where expires<=now();
 delete from public.sessions where expires<=now();
 insert into public.attempts values(bucket_key,1,now()+make_interval(secs=>seconds))
 on conflict(key) do update set hits=public.attempts.hits+1 returning hits into n;
 return n<=capacity;
end;
$$;
revoke all on function public.consume_attempt from public,anon,authenticated;
grant execute on function public.consume_attempt to service_role;
create table public.requests (
 id uuid primary key, user_id uuid not null references public.profiles,
 client_id uuid not null, unique(user_id,client_id),
 city text not null check(city in ('Mumbai','Mumbai Suburban','Ahilyanagar','Akola','Amravati','Beed','Bhandara','Buldhana','Chandrapur','Chhatrapati Sambhajinagar','Dharashiv','Dhule','Gadchiroli','Gondia','Hingoli','Jalgaon','Jalna','Kolhapur','Latur','Nagpur','Nanded','Nandurbar','Nashik','Palghar','Parbhani','Pune','Raigad','Ratnagiri','Sangli','Satara','Sindhudurg','Solapur','Thane','Wardha','Washim','Yavatmal')),
 created_at timestamptz not null default now(),
 quote text not null default 'Requested' check(quote in ('Requested','Reviewing','Sent','Accepted','Declined','Expired')),
 amount numeric(10,2) check(amount>0),
 payment text not null default 'Awaiting quote' check(payment in ('Awaiting quote','Due','Checking','Verified','Refunded')),
 production text not null default 'Not started' check(production in ('Not started','Queued','Printing','Ready','Paused','Cancelled')),
 delivery text not null default 'Not dispatched' check(delivery in ('Not dispatched','Shipped','Delivered','Returned')),
 history jsonb not null default '[]'
);
create index customer_requests on public.requests(user_id,created_at desc);
create function public.record_history() returns trigger language plpgsql set search_path='' as $$
declare event text;
begin
 if tg_op='INSERT' then
  new.history:='[]';
  event:='Quotation requested';
 else
  if (old.id,old.user_id,old.client_id,old.created_at) is distinct from (new.id,new.user_id,new.client_id,new.created_at) then
   raise exception 'Immutable identity';
  end if;
  new.history:=old.history;
  event:=concat_ws(' · ',
   case when new.quote<>old.quote then 'Quote — '||new.quote end,
   case when new.amount is distinct from old.amount then coalesce('₹'||new.amount::text,'Price under review') end,
   case when new.payment<>old.payment then 'Payment — '||new.payment end,
   case when new.production<>old.production then 'Production — '||new.production end,
   case when new.delivery<>old.delivery then 'Delivery — '||new.delivery end,
   case when new.city<>old.city then 'District — '||new.city end);
 end if;
 if length(event)>0 then
  new.history:=new.history||jsonb_build_array(jsonb_build_object('at',clock_timestamp(),'text',event));
 end if;
 return new;
end;
$$;
create trigger record_history before insert or update on public.requests for each row execute function public.record_history();
alter table public.profiles enable row level security;
alter table public.requests enable row level security;
alter table public.sessions enable row level security;
alter table public.attempts enable row level security;
revoke all on public.profiles,public.requests,public.sessions,public.attempts from public,anon,authenticated;
grant select,insert,update,delete on public.profiles,public.requests,public.sessions,public.attempts to service_role;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('designs','designs',false,4194304,array['image/webp']);
create policy private_designs on storage.objects as restrictive for all to anon,authenticated using(bucket_id<>'designs') with check(bucket_id<>'designs');
commit;
