# Owner operations

Use the trusted Supabase SQL editor. Pick the reference from the first query. Replace K-EXAMPLE, amounts and reasons. **Execute one applicable line at a time** and check the returned row. Communicate decisions via WhatsApp. No customer write access to these statements.

```sql
select r.*,p.name,p.phone,p.phone_verified_at, r.user_id::text||'/'||r.artwork::text as storage_path,
 amount+shipping as total, ceil((amount+shipping)*50)/100 as advance,
 amount+shipping-ceil((amount+shipping)*50)/100 as balance
from public.requests r join public.profiles p on p.id=r.user_id order by created_at desc;

update public.requests set review='Under Review' where reference='K-EXAMPLE' returning *;
-- If revision is needed, wait for resubmission on the same request.
update public.requests set review='Revision Required',reason='Please increase the lettering size.' where reference='K-EXAMPLE' returning *;
-- If we cannot make it. The customer sees "Not possible" and the reason.
update public.requests set review='Declined',reason='The letters would be too thin to print at this size.' where reference='K-EXAMPLE' returning *;
-- Changed your mind after declining
update public.requests set review='Under Review',reason=null where reference='K-EXAMPLE' returning *;
-- After review
update public.requests set review='Accepted' where reference='K-EXAMPLE' returning *;
update public.requests set amount=600, shipping=60 where reference='K-EXAMPLE' returning *;
-- After WhatsApp confirmation of the quote, district and exact address
update public.requests set confirmed_at=now() where reference='K-EXAMPLE' returning *;
-- Save the agreed Maharashtra district. The customer does not pick one online.
update public.requests set city='Pune',location_at=now() where reference='K-EXAMPLE' returning *;
-- Only after checking receipt of the advance in your bank account
update public.requests set advance_at=now() where reference='K-EXAMPLE' returning *;
update public.requests set production='Processing' where reference='K-EXAMPLE' returning *;
update public.requests set production='Printing' where reference='K-EXAMPLE' returning *;
update public.requests set production='Ready for dispatch' where reference='K-EXAMPLE' returning *;
-- Only after verifying the outstanding balance
update public.requests set paid_at=now() where reference='K-EXAMPLE' returning *;
update public.requests set delivery='Dispatched' where reference='K-EXAMPLE' returning *;
update public.requests set delivery='Delivered' where reference='K-EXAMPLE' returning *;
-- Alternative before delivery. Handle refunds separately.
update public.requests set cancelled='Cancelled at your request.' where reference='K-EXAMPLE' returning *;
```

What the customer asked for is in product_type and product_options. A request can have no picture, then artwork is empty. Use Storage → designs → storage_path to download privately. Prior files use the same folder and each versions entry’s id. Only customer-safe language belongs in reasons and history. The confirmed price locks, with 50% of total rounded up to the next paise due as advance. The portal refreshes on focus, once per minute while visible and on manual refresh.
