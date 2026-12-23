# Aayam · Story Circles and Business Cards

React/Vite storefront on Cloudflare Pages. Supabase holds private designs, identities, sessions and order data. No admin UI. Contact and payment verification are manual. Public copy and theme prompts live in src/main.jsx and src/Circle.jsx.

## Running and deploying

- Node 24, npm ci, npm run dev. The loopback server uses the same proxy as Pages. **By default this points to the live project.** For development use a separate Supabase project and replace the backend constant in public/_worker.js with its public function URL. No keys in Vite or the Worker. Use localhost or HTTPS for secure cookies.
- New project only — run supabase/schema.sql followed by supabase/phase2.sql once in SQL Editor. The latter guards against reinterpretation of legacy requests. Apply supabase/products.sql once after phase2.sql for the product type and options. The legacy kissa Pages project only redirects. Existing users log in again with their usual credentials on the new host. Deploy with `supabase functions deploy stories --use-api --no-verify-jwt --remote=PROJECT_REF`. This function handles registration itself and validates an opaque session on every private operation. It reads SUPABASE_URL, SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY from the Edge runtime only.
- Set VITE_BUSINESS_WHATSAPP in .env.pages.local with country code and digits only. npm run build:pages then deploy dist to the existing Pages project aayam-aia including _worker.js and _routes.json. Use a preview branch first. Production branch fresh-start. Restore the prior Pages deployment to roll back UI without deleting orders.
- npm test runs the public Playwright journey with Chromium. CHROMIUM_PATH can override the executable. KISSA_BASE_URL selects an HTTPS preview. Only set KISSA_TEST_MOBILE with an unused reserved number on a test project. This enables registration, upload, profile, duplicate and returning login tests and creates persistent fixtures. Run tests/lifecycle.sql against a disposable migrated Postgres instance. Confirm signed images, private tabs, mobile file picker, clipboard and WhatsApp on target devices.
- Check Edge, storage, auth and Pages quotas before increasing traffic. Review failed uploads periodically by comparing Storage paths with versions. Delete only confirmed stale orphans via Storage API after a retry window. Plan retention, backup and ownership-checked deletion before wider rollout.

## Decisions

BMAD’s journey and acceptance mapping separated anonymous creation, authenticated submission, revision and fulfilment. UI/UX Pro Max’s hierarchy, visible focus and reduced-motion guidance informed the hero, selected-theme action and carousel. Impeccable’s design and browser reviews led to keyboard scrolling, a persistent count, balanced descriptions and a clearer theme entry point. Kissa keeps its Instrument Serif, DM Sans, rust and cream palette. Illustrations are digital mockups. Local performance marks record copy, preview, login, registration and submission without customer details.

The mobile is a unique login identifier, never proof of ownership. Supabase Auth manages passwords under random internal aliases. phone_verified_at remains null. Session hashes expire in 14 days. Data API access for customer roles is denied, including Storage. The Edge function scopes queries by session user and issues short-lived signed previews. Treat those links as private. Recovery via WhatsApp requires independent evidence such as prior order and transaction documentation plus control of the original contact. Decline uncertain requests. Never ask for passwords or UPI PINs. Revoke all customer sessions before a controlled recovery. No automated reset or OTP.

See [owner operations](supabase/README.md).
