# Gift store UX review

Draft for product decisions • baseline `29c4978`

The [functional specification](../Gift%20website%20FSD.md) defines the launch scope. The [nine mockups](../design/canvas.json) supply the visual and interaction references. This review records gaps and proposed acceptance criteria. Prices are illustrative.

## Decisions before building checkout

| Decision | Evidence | Proposed resolution for review |
| --- | --- | --- |
| Which products launch? | The [home page](../design/Main.dc.html) features a photo lamp and frame. The FSD schedules photo products for phase 3. | Start with name-based gifts. Keep photo screens as later examples until upload, consent and fulfilment are ready. Confirm a viable starter bundle with measured costs. |
| What does ₹999 guarantee? | FSD pricing steps check the minimum first and round after checking margin. A shopper can clear the progress bar while checkout stays locked. | Treat ₹999 as the eligible item subtotal before discounts, as in the FSD. Show the actual discounted amount separately. Choose catalogue prices that sum exactly, and remove final rounding unless a visible adjustment is approved. Validate the ₹500 floor on the actual charge. |
| When does the box enter the order? | The FSD requires a box and the [bundle](../design/Bundle.dc.html) prices it at ₹249. The example starts with a ₹99 keychain. | Include the box explicitly in each priced starter. For custom orders ask the shopper to select a box before checkout. Show its price from the start and prevent duplicates. |
| When does the buyer approve? | [Customise](../design/Customise.dc.html) promises proof before printing. [Proposal](../design/Proposal.dc.html) promises design approval before payment. The FSD also describes a dispatch photo. | For catalogue orders propose payment → design approval → production. For bespoke orders propose approval → payment → production. Decide who receives dispatch photos and when the delivery estimate changes if approval is delayed. |
| Who handles bespoke requests? | [Design request](../design/DesignRequest.dc.html) promises a 24-hour response and two free revisions. [Planner](../design/Planner.dc.html) introduces split payments. | Keep both journeys as separate proposals until staffing, revision limits, quote validity, deposits and delivery capacity are confirmed. |

## Journey checks

| Path | Acceptance scenario |
| --- | --- |
| Discover | From [Home](../design/Main.dc.html), choose recipient, occasion and budget independently. Clearing a filter restores options. “Help me choose” opens guided discovery when available. |
| Personalise | Choose a starter or a keychain from a shared link. The correct template opens. Enter Aditi, change font and colour, go back, then resume. The name and style survive. Editing one line never silently changes another. Clear the name and try an overlength name. Offer initials or a larger template and ensure the sample Riya never enters a paid order automatically. |
| Build | ₹99 keychain + ₹249 box shows ₹348 and ₹651 remaining. Add a ₹799 lamp to reach ₹1,147. Remove the lamp and the minimum check returns immediately. Check box fit and revalidate eligibility after every edit. Test ₹998 and ₹999 separately with complete, margin-eligible fixtures. |
| Review | For the later photo fixture, ₹799 + ₹399 + ₹99 + ₹249 = ₹1,546. A missing photo blocks checkout and offers upload or removal. Removing the frame restores ₹1,147. If a ₹49 card earns the full ₹100 discount, show ₹1,495. Recalculate or remove the offer if capped. |
| Pay | At [guest checkout](../design/Checkout.dc.html), an unsupported pincode explains the service area and retains entered fields. Check consent and revalidate server price and availability before payment. A changed total needs reconfirmation. A pending payment offers a status check. A confirmed failure allows retry. Duplicate confirmations produce one paid order and one job per line. |
| Fulfil | A paid shopper gets an order link and clear next action. Where approval is required, a requested revision pauses production. Approval releases the agreed version. Show dispatch, tracking and support through delivery. |
| Get help | Skip a question in [Concierge](../design/Concierge.dc.html), change the name and open [Ideas](../design/Ideas.dc.html). Only supplied answers appear. Choosing an idea transfers its items and price. Keep quiz answers local. Before the first chat submission, explain what is transmitted and stored under FSD lines 171–182 and 411–426. Verify network requests match the notice. When chat is unavailable, chip-based browsing still works. |
| Request a design | Confirm contact permission before submission. Show waiting, revision, declined and expired states. Preserve the request across revisions. Only the latest valid proposal can proceed to checkout. |
| Plan an event | Check quantity, date and delivery area before handing off to WhatsApp. Provide copyable enquiry text when the app is unavailable. Treat an enquiry as pending until a human confirms capacity and price. |

## Shared design rules to test

Proposed defaults use 4 px spacing increments, 16 px mobile gutters, 12–14 px button radii, 16 px card radii and 52 px primary actions. Calculated contrast against white is 8.95:1 for berry, 6.70:1 for secondary text and 1.27:1 for the pale divider.

Keep the berry accent `#8A1C4A`, hover `#6B1238`, ink `#1B1B1F`, secondary text `#5B5B66` and white surfaces. Use Inter for controls and copy, Space Grotesk for headings and totals, and the tested personalisation fonts inside product previews. Reserve pale `#E7E3E6` for decorative separators. Use a stronger boundary where the outline identifies a control.

| Priority | Source finding | Verification before release |
| --- | --- | --- |
| Blocking | Home links converge on the same customiser, and Help me choose opens the lamp. The bundle checkout link is active despite a missing photo. | Exercise every entry point and direct checkout URL. Incomplete bundles return to the exact unresolved item. |
| Blocking | Checkout and proposal show fixed totals. Seller, contact, timing and policy destinations include placeholders. | Change an item and verify the summary, payment action and confirmation match. Resolve all customer-facing links and placeholders before publishing. |
| High | Mockups use a 390 × 1240 canvas. Bottom actions use absolute positioning. | At 320, 390, 768 and 1280 px, verify no clipping, horizontal page scroll or hidden actions. Reserve space for the bundle bar. Open the keyboard, increase text size and tab through the last field. |
| High | Preview and option controls need equivalent text feedback. | Use labelled radio groups for mutually exclusive options, expose selected state, and describe name, font and colour in text. Announce changed totals without moving focus. Check 44 px targets, visible focus and inline recovery instructions. |
| High | Mobile product and bundle views need a wider layout. | Start with two product columns on mobile and four on desktop. Stack the preview above inputs on narrow screens and place them side by side when space permits. Preserve reading order and one primary action. |

For a first usability session, ask a shopper to make a name gift for Aditi under ₹1,200, remove an item, restore a valid bundle and explain the total and delivery window. Record hesitation, incorrect expectations and any assistance needed.

## How to use this review

1. Resolve the open decisions in the FSD. Use BMAD for any remaining branching journey questions. Keep the existing product spec authoritative.
2. Use UI/UX Pro Max to check the proposed component rules against the existing mockups before choosing one shared design system. Review suggestions before persisting a master.
3. Use Impeccable critique on rendered customiser and bundle screens. Run its technical audit once the flow works in a browser. Track findings against the checks above.

Source review only. The referenced `support.js` is absent from this checkout. The three skill packages were not executed. Rendered layouts, assistive technology behaviour, printability and payment handling still require verification.

Method references · [BMAD Method](https://github.com/bmad-code-org/BMAD-METHOD) · [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) · [Impeccable](https://github.com/pbakaus/impeccable)
