# Aayam · Personalised 3D printed products

React/Vite storefront on Cloudflare Pages. Supabase holds private designs, identities, sessions and order data. No admin UI. Contact and payment verification are manual. Product words and pictures live in src/products.js, order form rules in supabase/functions/_shared/catalogue.js.

## Adding a product

1. Add its rules to `supabase/functions/_shared/catalogue.js`: is a picture required, optional or only for the customer's `own` design, which designs exist, and which questions to ask (size, colour, quantity and so on). The website form and the server check both use this file.
2. Add its words to `src/products.js` with the same id. Pick a `flow`: `design` (make artwork from a prompt), `photo` (send a photo), `choose` (pick one of our designs) or `custom` (describe an idea). Give it a `prompt`, so customers can make their own design in ChatGPT and upload it.
3. Add its pictures to `public/` as `name.webp` (1200 × 1200) and `name-small.webp` (600 × 600).
4. Run the tests, deploy the Edge Function first, then the site. No database change is needed.

To hide a product set `available: false`. Keep its entry, so old requests still open. To add a colour, add it to `colours` in catalogue.js once.

## Running and deploying

- Node 24, npm ci, npm run dev. The loopback server uses the same proxy as Pages. **By default this points to the live project.** For development use a separate Supabase project and replace the backend constant in public/_worker.js with its public function URL. No keys in Vite or the Worker. Use localhost or HTTPS for secure cookies.
- New project only — run supabase/schema.sql followed by supabase/phase2.sql once in SQL Editor. The latter guards against reinterpretation of legacy requests. Apply supabase/products.sql once after phase2.sql for the product type and options, then supabase/catalogue.sql once for any product, requests without a picture and the Declined review, then supabase/location.sql once so the district is saved by the owner. The legacy kissa Pages project only redirects. Existing users log in again with their usual credentials on the new host. Deploy with `supabase functions deploy stories --use-api --no-verify-jwt --remote=PROJECT_REF`. This function handles registration itself and validates an opaque session on every private operation. It reads SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY from the Edge runtime only.
- Set VITE_BUSINESS_WHATSAPP in .env.pages.local with country code and digits only. npm run build:pages then deploy dist to the existing Pages project aayam-aia including _worker.js and _routes.json. Use a preview branch first. Production branch fresh-start. Restore the prior Pages deployment to roll back UI without deleting orders.
- npm test runs the public Playwright journey with Chromium. CHROMIUM_PATH can override the executable. KISSA_BASE_URL selects an HTTPS preview. Only set KISSA_TEST_MOBILE with an unused reserved number on a test project. This enables registration, upload, profile, duplicate and returning login tests and creates persistent fixtures. Run tests/lifecycle.sql against a disposable migrated Postgres instance. Confirm signed images, private tabs, mobile file picker, clipboard and WhatsApp on target devices.
- Check Edge, storage, auth and Pages quotas before increasing traffic. Review failed uploads periodically by comparing Storage paths with versions. Delete only confirmed stale orphans via Storage API after a retry window. Plan retention, backup and ownership-checked deletion before wider rollout.

## Decisions

BMAD’s journey and acceptance mapping separated anonymous creation, authenticated submission, revision and fulfilment. UI/UX Pro Max’s hierarchy, visible focus and reduced-motion guidance informed the hero, selected-theme action and carousel. Impeccable’s design and browser reviews led to keyboard scrolling, a persistent count, balanced descriptions and a clearer theme entry point. Kissa keeps its Instrument Serif, DM Sans, rust and cream palette. Illustrations are digital mockups. Local performance marks record copy, preview, login, registration and submission without customer details.

The mobile is a unique login identifier, never proof of ownership. Supabase Auth manages passwords under random internal aliases. phone_verified_at remains null. Session hashes expire in 14 days. Data API access for customer roles is denied, including Storage. The Edge function scopes queries by session user and issues short-lived signed previews. Treat those links as private. Recovery via WhatsApp requires independent evidence such as prior order and transaction documentation plus control of the original contact. Decline uncertain requests. Never ask for passwords or UPI PINs. Revoke all customer sessions before a controlled recovery. No automated reset or OTP.

See [owner operations](supabase/README.md).
