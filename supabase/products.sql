begin;
alter table public.requests
 add column product_type text not null default 'STORY_CIRCLE' check(product_type in ('STORY_CIRCLE','BUSINESS_CARD')),
 add column product_options jsonb not null default '{}',
 drop constraint valid_price,
 add constraint valid_price check(amount is null or (amount>0 and (product_type='BUSINESS_CARD' or amount>=500) and amount<'Infinity' and review='Accepted'));
commit;
