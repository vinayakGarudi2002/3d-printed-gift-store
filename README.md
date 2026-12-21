# Kissa

A personalised keepsake studio for Maharashtra. Kissa evokes the story behind a gift and leaves room for future products. Brand, domain and trademark availability are unverified. The VINAYAK photograph is the supplied sample.

## Local use

Use Node 24. Run `npm ci` then `npm run dev` and visit http://127.0.0.1:5173. This loopback server defaults to a development-only SQLite database in `.local/kissa.sqlite`. Use fictitious Indian mobile numbers. Local verification displays a randomly generated six-digit code on the page. Set BUSINESS_WHATSAPP in .env.local to a number you control to enable the chat link. Copy values selectively from .env.example and set LOCAL_DEVELOPMENT=true for the local adapter.

Run `npx playwright install chromium` and `npm test` with port 5173 free. CHROMIUM_PATH optionally selects an existing browser. Tests use .local/test.sqlite, a one-second resend window, and a placeholder chat destination. They inspect the link without sending a message. Run `npm run build` for production assets. Standalone Vite preview only serves the frontend.

## Production setup

1. Create a dedicated Supabase project. Run [schema.sql](supabase/schema.sql) once in the SQL editor. It creates the private designs bucket, default-deny customer tables, session and attempt tables, and history trigger. Keep database access restricted to the operator. Require MFA for operator access.
2. Enable phone sign-in with new signups, configure Twilio Programmable Messaging with an approved WhatsApp sender and authentication template, and verify Indian delivery. Configure six digits, five-minute validity and at least 60 seconds between sends. Apply provider quotas and spend alerts. The API requests the WhatsApp channel. Supabase verifies phone tokens using the sms verification type. [Supabase phone setup](https://supabase.com/docs/guides/auth/phone-login)
3. Import the repository into a Vercel project with Node 24, Vite, build command `npm run build` and output `dist`. Use a commercial plan such as Pro for this business. The Hobby terms restrict commercial use. Review current costs before activating. [Terms](https://vercel.com/legal/terms) · [Function limits](https://vercel.com/docs/functions/limitations)
4. Add SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_SERVICE_ROLE_KEY and BUSINESS_WHATSAPP (international digits including 91, without +) to server environment variables. Set LOCAL_DEVELOPMENT=false. Production and Vercel always select cloud services. Keep privileged keys out of VITE_* variables. Use separate credentials and storage for previews.
5. Deploy on the provided HTTPS subdomain. Check /api/me returns dev false and an anonymous profile, then verify two real test numbers, sender template, preview isolation, concurrent retries, owner update history, sign-out and returning login. Verify the configured chat recipient before publishing. Optionally add a domain in Vercel and configure Cloudflare DNS with the records Vercel supplies.

## Owner workflow

Use Supabase with controlled database access. Search requests by the UUID in the WhatsApp draft. Each reference identifies one design and follows it through fulfilment. Confirm the caller matches profiles.phone for the request's user_id. The private Storage path is designs/<user_id>/<id>.webp. Confirm district and address in Maharashtra, price and timing before accepting. Share UPI details privately and verify funds independently before changing payment. For example, substitute the real request UUID in the SQL editor.

```sql
update public.requests set quote='Sent', amount=950
where id='<request UUID>' and quote='Reviewing';
update public.requests set payment='Verified', production='Queued'
where id='<request UUID>' and quote='Accepted' and payment='Checking';
```

See schema checks for allowed values. Each update appends changed facts automatically. The dashboard reads fresh records on opening and refresh. For erasure, remove the private image and corresponding records through the operator account in accordance with applicable retention requirements. Periodically reconcile orphan files from interrupted uploads against request IDs before deleting them.

## Architecture and design

React on Vite calls same-origin Express routes. Supabase Auth verifies possession before the API issues an opaque 24-hour HttpOnly, SameSite cookie, Secure in production. Server-side session hashes identify the owner. RLS and revoked client grants keep private tables behind the API. Only server code can read a matching owner's files. The request UUID alone never grants access. Customer writes cover submission and display name. Status changes are database operations. The private image endpoint streams the submitted design through an authenticated request.

JPEG, PNG and WebP inputs are capped at 3 MiB and 25 MP. Base64 fits below Vercel's 4.5 MB body limit. Sharp validates and re-encodes to WebP, stripping metadata and constraining dimensions to 4096 px. A unique customer/draft pair makes a repeated submission idempotent. A refreshed browser tab loses unsubmitted artwork. Browser performance marks for copy, preview and saved quote contain no user fields and stay local.

- [BMAD](https://github.com/bmad-code-org/BMAD-METHOD) product and UX guidance shaped the [journey](PRODUCT.md), one-level modal flow, direct upload shortcut and verification boundary. Architecture and QA guidance led to separate lifecycle fields, ownership checks and end-to-end tests. We used the selected repo playbooks directly.
- [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) design-system search informed the warm near-black palette, editorial serif with sans-serif controls, clear CTA hierarchy and touch targets. Instrument Serif, DM Sans and terracotta echo the wood and ink of the sample.
- [Impeccable](https://github.com/pbakaus/impeccable) craft guidance, detector and two screenshot reviews led to explicit prompt wording, a zoom control, narrow-screen layout changes and improved dialog transitions.
