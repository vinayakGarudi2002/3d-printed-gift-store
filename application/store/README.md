# Dearly review build

For the ZIP handoff, extract the archive, open the extracted folder in a terminal and run `node server.mjs`. Open [localhost:4173](http://127.0.0.1:4173).

Run `node application/store/server.mjs` from the repository root with Node 20+ and open [the shop](http://127.0.0.1:4173). The server needs no installed packages. Use localhost or HTTPS for browser-generated order IDs. The original design boards are independent of this build.

## Approval walkthrough

Choose the glow set, change Riya to a different name and pick Navy. Add the set, edit one item and refresh to check saved choices. Try removing the gift box to see the minimum, then add it back. At guest checkout use fictional details, e.g. Test User, 9999999999, Test Road Mumbai, 400001. Try a failed test payment, retry and reload the receipt. No money moves and no messages or production jobs are sent.

## Private staging

- Run one Node process behind HTTPS with restricted reviewer access. Set `HOST`, `PORT` and `ORDER_DIR` as needed. Mount a persistent private writable directory outside the public files. The default is `application/store/orders`. Orders include address and phone in plain JSON. Use fictional records only and dispose of review data after testing.
- With no credentials the server uses a local simulator. For [Razorpay test checkout](https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/) supply `RAZORPAY_KEY_ID` (test prefix only), `RAZORPAY_KEY_SECRET` and `WEBHOOK_SECRET` through the staging host. Configure [signed webhooks](https://razorpay.com/docs/webhooks/validate-test/) for `payment.captured` at `/webhook` on the same HTTPS host. Test successful, delayed, cancelled and duplicate callbacks before relying on this integration. Live keys are rejected.
- To repeat the browser review with Edge installed, run `npm install --no-save --package-lock=false playwright-core@1.51.1` in this folder, then `node review.mjs`. The review uses a temporary directory and simulator regardless of staging credentials.

## Before public sales

Confirm branding, product photos, tested print limits, real prices, margins, rounding, seller details, policies, consent and shipping coverage. Current PIN checks are illustrative prefix checks only. The selected date is stored without scheduling reminders. Replace file storage with transactional order and payment storage, add abuse protection and retention controls, verify gateway reconciliation, implement fulfilment, tracking and notifications, and test refunds. The review build uses SVG previews and an editable local bundle. It excludes 3D turntables, photo uploads, chat, coupons and bulk orders.
