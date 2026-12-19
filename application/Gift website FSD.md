# Gift website FSD

Dec 13, 2026

## Summary

A no-login gift store that sells personalised bundles built around a 3D-printed hero item, with a stated minimum order of ₹999, delivery included. Shoppers start from a priced starter bundle or build their own, and pay prepaid on the website. It is made on one Bambu Lab A1 mini in Mumbai and delivers within Maharashtra at launch. Small items such as a name keychain are sold only inside a bundle, so every order carries enough margin to cover effort, printing and delivery.

The design rests on five decisions:

- **Bundles with visible prices.** Starter bundles show a price, and each item card shows what it adds to a bundle. The minimum order is stated on the home page. Indian rules on drip pricing and forced action rule out hidden prices and a surprise checkout lock.
- **The lamp is the hero, the keychain is the hook.** Name keychains sell for ₹100–200 across the market. Personalised lamps sell for ₹799–1,399 and carry the margin. The hero is a printed photo or name panel on a bought LED base, which prints in under 5 hours; a fully printed lamp takes 10–12.
- **Instant price, not a manual quote.** A rule-based engine prices the bundle in the browser. A shopper who waits for a quote usually leaves.
- **Preview without AI.** The recipient's name is drawn onto a product template in the browser, at zero cost per preview. The printable file is made only after payment.
- **Instagram to discover, website to pay.** Every bundle has a link that opens ready to personalise. Orders are prepaid only.
- **Understand the shopper cheaply first.** Three tap questions sort the grid for free. The LLM chat starts only when the shopper types.
- **Hard spend caps.** Every paid call (chat, AI image) has a per-session limit and a daily budget, with a free fallback.
- **Reliability as the selling point.** Large gifting sites are rated poorly for late and wrong deliveries. An honest date, a proof photo and a reachable person are the differentiators.

Prices are in rupees. All rupee figures in this document are illustrative until real costs are entered.

## Market and competitors in India

A plain name keychain sells for ₹100–200 everywhere, so it cannot carry margin; the personalised lamp and the bundle are where the margin is. Prices below are as listed on each page on 13 December 2026.

| Business | Model | Example prices | Delivery | Relevant to this store |
| --- | --- | --- | --- | --- |
| [FNP](https://www.fnp.com/personalised-key-chains-lp) | Large marketplace | Name keychain ₹199; personalised LED lamps ₹799–999; photo frames ₹449–999 | Same day or midnight in select cities | Sets the price ceiling for single items |
| [IGP](https://www.igp.com/personalized-keychains) | Large marketplace | Photo and leather keychains ₹445; hampers ₹645–2,495 | Same day in many cities | Delivery-speed badge on every product |
| [Winni](https://www.winni.in/personalised-gifts) | Large marketplace | Photo frames ₹949–1,699; personalised lamps ₹999–1,399 | 3–4 days shown | Courier charge only under ₹499 |
| [Oye Happy](https://www.oyehappy.com) | Quirky gift brand | Custom medal frame ₹499; LED couples frame ₹990 | Not stated | Free shipping above ₹999 |
| [BoxUp](https://www.boxupgifting.com) | Curated hampers plus builder | Items from ₹180; most hampers ₹1,000–3,500 | 24–48 hours | Builder runs on a standard Shopify bundle app |
| [Confetti Gifts](https://www.confettigifts.in) | Curated plus make-your-own hamper | Best-sellers ₹621–4,990 | Personalised: 4–5 days metros, 7–10 days elsewhere | Closest match on delivery promise |
| [The Zappy Box](https://www.thezappybox.com) | Curated plus make-your-own | Hampers ₹1,940–2,799; personalised items ₹450–999 | Ships in 1–2 days | Flow: pick hamper, pick goodies, add note; free shipping above ₹999 |
| [GiftstoIndia24x7](https://www.giftstoindia24x7.com/i/aih-create-your-own-hamper-assorted) | Fixed-price create-your-own | Hamper ₹749 flat, shipping included | Ships in 1 business day | Fixed price, no per-item prices |
| [Layerwise 3D](https://m.indiamart.com/layerwise-3d-techoonolgies/3d-lamp.html) | 3D-print seller on IndiaMART | Name keychain ₹100–150; lithophane photo lamp ₹700; name stand ₹250 | On enquiry | No cart; orders by call or WhatsApp |
| [Vision 3D Printing](https://m.indiamart.com/vision-3d-printing/keychains.html) | 3D-print seller on IndiaMART | Name keychain ₹160 | On enquiry | No cart |

What this means for the design:

- **The keychain is the hook, not the product.** It appears in bundles and as a free or low-value add-on. A 3D name keychain is listed near ₹90 on Meesho (search result only, not confirmed on the page).
- **The lamp is the hero.** Makers list lithophane lamps at ₹150–700, while marketplaces sell personalised LED lamps at ₹799–1,399.
- **₹999 is the right anchor.** It matches the free-shipping threshold at Oye Happy and The Zappy Box and sits at the bottom of the usual hamper range of ₹1,000–3,500.
- **Reliability is the incumbents' weak point.** FNP holds [1.7 out of 5 from 5,197 reviews](https://www.trustpilot.com/review/fnp.com) and IGP [2.0 from 5,273](https://www.trustpilot.com/review/igp.com) on Trustpilot, mostly for late or missed deliveries, wrong items and refused refunds.
- **Speed is not the fight.** Made-to-order cannot match same-day delivery. The comparison set is the 4–10 day personalised brands, with the date stated upfront and kept.
- **3D-print sellers have no storefront.** Those found sell through IndiaMART enquiries. A cart-based, bundled 3D-print offer has little direct competition.

Published market-size figures conflict by a factor of about 90 between [TechSci](https://www.researchandmarkets.com/report/india-gifting-market) (USD 75 billion, 2024) and [IMARC](https://www.imarcgroup.com/india-gifting-market) (USD 0.85 billion, 2026), so neither is used here.

## Competitor flow teardown

No competitor walked through shows a working live preview of a personalised name, and none offers a font or colour choice; that is this store's clearest product advantage. Each flow was walked in a browser on 13 December 2026, up to but not into payment.

### Hamper builders

| Site | Steps | Box price | Minimum | Running total | Delivery |
| --- | --- | --- | --- | --- | --- |
| [Confetti](https://confettigifts.in/collections/style-your-own-gifts/products/make-your-own-hamper-her) | One screen: choose a box, then rows of items by category | ₹290–1,590 | Box plus one item | Top right of the builder | 3–7 business days |
| [The Zappy Box](https://thezappybox.com/collections/make-your-own-zappy) | A banner names three steps over an ordinary product list; each item goes to the cart separately | From ₹399 | None seen | Cart only | Dispatch in 1–2 days, then 2–7 days |
| [BoxUp](https://boxupgifting.com/apps/gbb/easybundle/1) | Choose box, add products, select a card, personalise | ₹380–1,980 | Three products, shown only as an error | Fixed bottom bar with thumbnails and total | 1–2 days plus 5–7 days |
| [Angroos](https://angroos.com/build-my-hamper) | Occasion and recipient, products, card, extras, box, review | ₹200–900, with a check that the items fit | None, and it says so | Fixed bar with current total | Shown at checkout |

All four show item prices inside the builder and charge for the box as its own line. Greeting cards cost ₹20–50. Dotted i sells empty boxes only.

### Personalised product pages

| Site | Product and price | Name entry | Live preview | Proof before making |
| --- | --- | --- | --- | --- |
| [FNP](https://www.fnp.com/gift/personalised-name-key-chain) | Name keychain ₹199 | One text field, 15 characters | None; the photo keeps a sample name | None seen |
| [IGP](https://www.igp.com/p-personalized-3d-bike-keychain-206380) | Bike keychain ₹495 | One text field, 10 characters | A preview pane exists but did not update with the typed name | None seen |
| [Oye Happy](https://oyehappy.com/products/worlds-best-boyfriend-custom-medal-frame) | Medal frame ₹499 | Form asks for an email and a photo first | Not seen | None seen |
| [ArcMorph](https://arcmorph.in/product/photo-lithophane/) | Photo lithophane ₹599 | Colour, size, photo upload | None; a 3D preview is promised within 24 hours | Yes: digital proof, then photos before dispatch |

### What the store takes from this

- **Live preview with font and colour choice.** Nobody has it. The preview must replace the sample name the moment the shopper types.
- **The box is a priced item.** Shoppers already expect to pay ₹200–400 for a basic gift box. The box is a required line in every bundle, not a hidden cost.
- **Bundle bar copied from BoxUp.** Thumbnails of the items, line amounts and the total stay fixed at the bottom.
- **The minimum is stated before it blocks.** BoxUp's three-item rule appears only as an error. This store shows its minimum from the first screen.
- **Totals always equal the visible amounts.** Two builders showed totals that did not match the item prices. Any tax or fee appears as its own line.
- **Proof before printing.** Only ArcMorph promises it. This store sends the final design for approval, then a photo before dispatch.
- **A box-fit check.** Angroos confirms the chosen items fit the chosen box. The bundle engine does the same, using the item sizes in the catalogue.
- **No email or sign-up before customising.** Oye Happy asks for an email first; this store asks for nothing until checkout.
- **Payment terms shown early.** Only one site states its payment options before checkout. "Prepaid only" appears on the product page.

## Business model

Every order must leave at least ₹500 after all direct costs. The site enforces this through a minimum bundle value, not through per-item prices.

- **Minimum order, stated upfront.** "Minimum order ₹999, delivery included" appears on the home page, on every product page and in the bundle bar. Checkout opens when the bundle reaches it.
- **Starter bundles.** Three to five ready-made bundles priced from ₹999 to ₹1,999 are the main entry point. The shopper personalises the items and can swap or add.
- **Margin floor.** The engine never lets the final price fall below direct cost + delivery + payment fee + ₹500, whatever coupon is applied.
- **Mixed sourcing.** In-house 3D printing supplies the personalised hero item. Outsourced items (box, chocolates, diary, frame print, brass keychain, clock motor) raise bundle value with little of your time.
- **Bulk fillers.** Diaries, chocolates and boxes are bought in bulk, so each added filler costs almost no effort.
- **Prepaid only.** UPI and cards through the payment gateway; no cash on delivery, because a returned personalised item cannot be resold.
- **Delivery promise.** Making time and shipping time are shown separately and total 5–10 business days. Each occasion has an order-by cutoff date.

### Coupons

| Coupon | Trigger | Purpose |
| --- | --- | --- |
| Bundle step | Third and fourth item added | Pushes bundle size: "Add one more, save ₹100" |
| First order | New phone number at checkout | Converts first-time visitors |
| Occasion | Festival window (Valentine's, Rakhi, Diwali, Christmas) | Seasonal campaigns |
| Comeback | Bundle left unpaid for 24 hours, phone number known | Recovers abandoned bundles |
| Referral | Code shared by a past buyer | Low-cost acquisition |

Only one coupon applies per order. The engine caps each discount so the margin floor holds, and shows the capped amount honestly.

## User flow

Jaya wants a Christmas gift for a friend and has a name keychain in mind. She arrives from an Instagram Reel and ends up paying for a four-item bundle.

1. **Lands on the home page.** No login. The header reads "Minimum order ₹999, delivery included". She sees three recipient chips, priced starter bundles and the product grid.
2. **Taps "For her".** Bundles and grid re-sort. Each item card shows what it adds to a bundle, for example "Name keychain, adds ₹99".
3. **Opens the name keychain.** She types her friend's name. The preview updates as she types. She picks a font and a colour. The page says the keychain is sold as part of a bundle.
4. **Taps "Add to bundle".** The bundle bar appears: 1 item, ₹99, "Minimum order ₹999".
5. **Sees a matching bundle.** The "Bestie set" is offered with her friend's name already on the lamp, the frame and the keychain, at one price. One tap switches her bundle to it.
6. **Adjusts the bundle.** She uploads a photo for the frame and adds chocolates. The bar shows the new total and one offer: "Add one more item, save ₹100".
7. **Reviews the bundle.** One page shows every item with its preview and amount, delivery and tax lines, the total, the making and shipping time and the order-by date.
8. **Checks out as a guest.** She enters name, phone and address, optionally her friend's birthday for a reminder, and pays by UPI or card.
9. **Gets confirmation.** An order page link and a WhatsApp message show status. A proof photo arrives before dispatch.

The same flow works if she starts in the chat instead of the grid. The chat ends by placing items in the same bundle.

## Screens and UI

Four screens carry the whole purchase, and every main action is visible without scrolling or menus. The design is mobile-first, because most gift shoppers arrive from Instagram or WhatsApp links on a phone.

| Screen | What the shopper sees | Primary action |
| --- | --- | --- |
| Home | Minimum order line, three recipient chips, priced starter bundles, product grid (2 columns on mobile, 4 on desktop), chat button | Open a bundle or product |
| Customiser | Large live preview on top, inputs below (name, font, colour, photo upload where relevant), matching suggestions, share and WhatsApp buttons | Add to bundle |
| Bundle | Item previews with amounts, edit and remove, coupon field, delivery and tax lines, total, making and shipping time | Checkout |
| Checkout | Name, phone, address, optional occasion reminder, consent box, prepaid payment | Pay |

Elements present on every screen:

- **Bundle bar** fixed at the bottom: item count, live price, progress to the minimum, checkout button (disabled until the minimum is met).
- **Chat button** bottom right, labelled "Help me choose", not a bare icon.
- **Delivery line** in the header: "Minimum order ₹999 · Delivered in 5–10 business days".

UI rules:

- One primary button per screen, in one accent colour.
- No hamburger menu for core actions; no account, wishlist or category tree in version 1.
- Grid cards show a photo, a name and "Personalise". Each card also shows what the item adds to a bundle.
- Tap targets are at least 44 px; text contrast meets WCAG AA; every image has alt text; the preview has a text description of the chosen name, font and colour.
- The shopper's bundle and answers persist in the browser, so a return visit resumes where she left.

## Understanding the shopper

The site builds a gift profile for each visitor and uses it to sort the grid, pre-fill customisers and pick suggestions. The profile is filled in two layers, the free one first.

### Gift profile

| Field | Example | Filled by |
| --- | --- | --- |
| Recipient | Her, him, anyone | Chip |
| Occasion | Christmas, birthday, anniversary | Chip |
| Relationship | Friend, partner, parent, colleague | Chip or chat |
| Recipient name | Typed once, reused in every preview | Customiser or chat |
| Interests | Coffee, travel, cricket, reading | Chat |
| Style | Font, colour, motif of the first customised item | Customiser |
| Budget band | Under ₹1,000, ₹1,000–2,000, above | Chip or chat |

### Layer 1: tap questions (no LLM)

Three chip rows on the home page: who it is for, the occasion, the budget band. Each tap re-sorts the grid at once. Products carry tags for recipient, occasion and interest, and sorting is a tag match. This costs nothing and covers most visitors.

### Layer 2: chat concierge (LLM)

The chat opens with the chips already answered and one curious question, for example "What is she into these days?". It behaves like a shop assistant: one short question at a time, each followed by one to three product cards.

- **Goal.** Reach a bundle above the minimum in as few turns as possible.
- **Tools the model can call.** Search catalogue by tags, read the current bundle, add an item with customisation, read the bundle price. It cannot invent products or prices; both come only from tool results.
- **Output.** Short text plus product cards with an "Add to bundle" button. The model never writes prices in free text.
- **Profile capture.** After each turn the model returns updated profile fields as structured data. The grid behind the chat re-sorts to match.
- **Tone.** Warm and curious about the recipient, never about the shopper's private life. It asks only what helps choose a gift.
- **Privacy.** The opening line says the chat is an AI assistant. Chat text is stored against the anonymous session, and deleted after 90 days.

### Recommendations

Suggestions follow rules, not a model:

1. Carry the style of the last customised item onto the suggested item's preview.
2. Prefer the item that takes the bundle past the minimum with the least added cost to you.
3. After the minimum, suggest high-margin fillers (chocolates, card, box upgrade).
4. Never suggest more than three items at once.

## Custom design preview

Previews are drawn in the shopper's browser from templates, so a preview costs nothing however many names she tries. No model is generated per visitor.

| Level | What it is | Where it runs | Cost per preview | When it is allowed |
| --- | --- | --- | --- | --- |
| 1. Template overlay | Name, font and colour drawn onto a product photo with a mask (SVG or canvas) | Browser | Zero | Always, live while typing |
| 2. 3D turntable | Extruded name on a base shape, rotatable (three.js) | Browser | Zero | Hero printed items, on tap |
| 3. AI scene image | The item shown in a styled gift scene | Paid image API | Paid | Only after the bundle meets the minimum, 2 per session |
| 4. Print file | STL from a parametric script (OpenSCAD or CadQuery) with the name as a parameter | Your PC | Zero | Only after payment |

How each product type is previewed:

- **Printed name items** (keychain, nameplate, lamp base): levels 1 and 2. Each template defines a text box, maximum characters and allowed fonts, so every preview is printable.
- **Photo items** (frame, photo lamp): the uploaded photo is cropped and placed inside the frame template in the browser. The photo uploads to storage only when the item is added to the bundle.
- **Outsourced items** (box, diary, brass keychain): level 1 only, with the name or initials on a fixed position.
- **Unchanged items** (chocolates): a plain photo.

Rules that protect the budget and the print queue:

- Name length is limited per template (for example 10 characters on a keychain). Longer names switch to initials or a larger product.
- Fonts are limited to four or five that are tested for print strength.
- The preview carries the note "Final product may differ slightly". A proof photo is sent on WhatsApp before dispatch for orders above a set value.
- Level 3 is optional and can stay off at launch. It is a selling aid, not part of production.

## Catalogue and sourcing

Products sit in three tiers, and a healthy bundle has one hero, one or two add-ons and one or two fillers.

| Tier | Role in the bundle | Products | Made by | Your effort |
| --- | --- | --- | --- | --- |
| Hero | The personalised reason to buy; carries the margin | Photo or name panel on an LED base, lithophane box, name stand, nameplate up to 18 cm; fully printed lamps as a limited premium item | Printed in-house on one A1 mini; ready-made LED base bought in | High |
| Add-on | Raises value, carries the same design | Photo frame with print, clock, brass cut-out keychain, engraved diary | Print, motor and brass cutting outsourced locally; assembly in-house | Medium |
| Hook and filler | Draws the shopper in or tops up the bundle at low effort | 3D-printed name keychain, greeting card with written message, designed cardboard box, plain diary, chocolates (after the food registration is confirmed) | Keychains batch-printed in-house; the rest bought in bulk or from a local supplier | Low |

Each product record holds what the engine and the workshop need:

- Tier, tags (recipient, occasion, interest) and photos.
- Direct cost, bundle value (the amount it adds to the price) and effort minutes.
- Print hours and filament grams for printed items.
- Supplier, supplier lead time in days and minimum batch for outsourced items.
- Preview template and customisation fields.
- Stock count for bulk items; daily capacity for printed items.

Launch with 8 to 12 products: three heroes, four add-ons, three fillers. New products are added from the admin page without code changes.

## Production on the A1 mini

Print hours, not material, are the limit: one A1 mini makes one full printed lamp a day, or two to four smaller hero items. Filament and electricity cost little, so the catalogue and prices are built around margin per print hour.

### What the printer allows

| Limit | Value | Consequence |
| --- | --- | --- |
| [Build volume](https://bambulab.com/en/a1-mini/tech-specs) | 180 × 180 × 180 mm | Nameplates up to 18 cm straight, about 23 cm on the diagonal; lamp shades up to 18 cm tall; a 15 × 15 × 8 cm box fits |
| Materials | PLA, PETG and TPU; ABS, ASA and nylon not recommended | All products are PLA or PETG |
| [Average power](https://wiki.bambulab.com/en/general/power-consumption) | About 80 W printing PLA | Electricity is about ₹1 per print hour at [Mumbai residential rates](https://www.adanielectricity.com/-/media/ElectricityFeature/ElectricityNew/Tariff/Revised-Electricity-Tariff-Effective-From-1-Apr-2026-FY-202627.pdf) |
| Colours | One at a time without the AMS lite add-on | Two-colour names use raised text and one filament swap per plate, which avoids purge waste |

### Cost and time per item

Print times and weights below come from model listings that could not be opened directly, so they are estimates. Each launch product must be sliced in Bambu Studio and test-printed before its price is set.

| Item | Filament | Print time | Material cost | Units per 12-hour day |
| --- | --- | --- | --- | --- |
| Name keychain | About 6 g | About 20 minutes; batch plates are faster per piece | ₹4–8 | 25–30 singly, more in batches |
| Lithophane photo panel, 10 cm curved | Not stated | About 4.5 hours | To be measured | 2 |
| Lithophane box | Not stated | About 4.8 hours | To be measured | 2 |
| Moon lamp, 15 cm | About 90 g | About 10 hours | ₹55–120 | 1 |
| Multi-part lithophane lamp | About 130 g | About 12 hours | ₹80–170 | 1 |
| Small box with lid | About 40 g | About 1 hour 45 minutes | ₹25–55 | 5 |

Filament costs ₹565–750 a kilogram from [Numakers](https://india.numakers.com/products/pla-filament) and ₹1,199–1,350 from [Bambu Lab through WOL3D](https://www.wol3d.com/?s=bambu+pla&post_type=product). Material cost above uses that range. A ready-made USB LED base costs [₹42–120 wholesale](https://m.indiamart.com/impcat/3d-illusion-lamp.html).

### Design consequences

- **The hero is a printed panel on a bought LED base.** A photo or name panel prints in under 5 hours and sits on a ready-made base. A fully printed lamp takes 10–12 hours and is offered only as a premium, limited-slot item.
- **Capacity is about two hero bundles a day.** At 12 printing hours and 80% use, one printer supports roughly 60 hero bundles a month. At a ₹500 margin that is about ₹30,000 a month.
- **Price by print hour.** Each printed item's bundle value must earn a set margin per print hour (suggested ₹100). A 4.5-hour panel must therefore add at least ₹450 over its material cost; a 20-minute keychain needs only ₹35.
- **Non-printed items lift margin without using the printer.** Frames, diaries, clocks and boxes raise order value at zero print hours, which is why every bundle includes them.
- **Boxes are bought, not printed.** A printed box takes hours that a hero item could use; a stock cardboard box costs less than the print time is worth.
- **Keychains are batch-printed overnight** on one plate, grouped by colour.
- **A second printer is the growth step.** The A1 mini costs [₹21,499](https://wol3d.com/product/bambu-lab-a1-mini-3d-printer/), about the margin from 43 orders, and doubles capacity.
- **Own designs only.** Models downloaded from MakerWorld under its standard licence [cannot be sold as prints](https://forum.bambulab.com/t/understanding-makerworlds-standard-digital-file-license/257609) without the creator's permission. Templates are designed in-house with open-licensed fonts; photo panels come from a lithophane generator whose commercial terms are checked first.
- **Spares on the shelf.** One spare hotend and one spare build plate are kept in stock, since several Indian sellers listed them as out of stock.

## Mumbai sourcing and delivery

The store launches from Mumbai and delivers within Maharashtra only, which keeps it under the GST threshold and inside a 1–4 day courier zone. Prices below are listing prices seen on 13 December 2026, not quotes.

### Where to source

| Input | Source | Indicative price | Note |
| --- | --- | --- | --- |
| Stock gift boxes, hamper trays, pouches | [Crawford Market lanes](https://lbb.in/mumbai/things-to-do-in-crawford-market) (Jageshwar Collection, SuperNova) | To be quoted in person | No minimum; brand with a printed sleeve or sticker |
| Custom printed rigid boxes | [Synthesis Communications, Mumbai](https://www.indiamart.com/synthesiscommunications/gift-boxes.html) | ₹100–350 each | Minimum 500–1,000 pieces; not for launch |
| Printed mailer boxes | [Vistaprint](https://www.vistaprint.in/packaging-materials/mailer-boxes) | Not shown | Minimum 50; single-colour print |
| LEDs and electricals | [Lohar Chawl, Kalbadevi](https://en.wikipedia.org/wiki/Lohar_Chawl) | To be quoted in person | Ask for BIS-registered modules |
| Photo prints | [Zoomin](https://www.zoomin.com/photo-prints) | 4x6 about ₹8, 5x7 about ₹10 each in packs of 24 | A local lab is needed for single prints at short notice |
| Photo frames | [IndiaMART, Mumbai sellers](https://m.indiamart.com/impcat/photo-frame.html) | 4x6 synthetic ₹135; brass ₹230 |  |
| Clock movements | [The Radio Watch Co](https://m.indiamart.com/radio-watch-co) | Movement ₹20–50, hands ₹10 |  |
| Brass or steel name cut-outs | [Laser job-work, Vasai](https://m.indiamart.com/bhoomi-engineering-vasai) | Steel ₹300, brass ₹450–500 per square foot | Nest many names on one sheet |
| A5 diaries | [IndiaMART, Mumbai](https://dir.indiamart.com/mumbai/diaries.html) | ₹50–110 basic, ₹150–360 premium |  |
| Honeycomb wrapping paper | [IndiaMART](https://m.indiamart.com/br-tradex/paper-bubble-wrap.html) | ₹300–375 per 100 m roll |  |

### Delivery

| Zone | Option | Cost for a parcel up to 1 kg | Time |
| --- | --- | --- | --- |
| Mumbai, same day | [Porter](https://porter.in/two-wheelers/mumbai) or [Borzo](https://borzodelivery.com/in/cities/delivery-service-mumbai) two-wheeler | From ₹48, plus about ₹9 per km | Same day |
| Mumbai | [India Post Speed Post](https://www.indiapost.gov.in/mailproducts/domesticservices/speedpostparceldomestic) | ₹48 plus GST | 1–2 days |
| Maharashtra | Speed Post | ₹101 plus GST | 1–4 days |
| Mumbai and Maharashtra | Courier aggregator such as [Shipmozo](https://www.shipmozo.com/pricing) | About ₹26–35 per 500 g plus 10% fuel surcharge | Varies by courier |

- **Box size sets the courier bill.** Couriers charge on length × breadth × height ÷ 5,000. A 25×20×12 cm box bills as 1.2 kg even when it weighs 500 g. The standard bundle box is therefore 22×18×12 cm, which bills as 1 kg.
- **Same-day in Mumbai is a paid add-on** for ready-stock bundles, charged at the rider's rate.
- **Checkout accepts Maharashtra pincodes only** until the business is GST-registered. One sale outside the state removes the exemption.

### Registrations in Maharashtra

| Registration | What it is | Cost |
| --- | --- | --- |
| [Udyam](https://udyamregistration.gov.in/) | Small-business registration; one of the proofs the payment gateway accepts | Free |
| [Shop Act intimation](https://www.india-briefing.com/news/maharashtra-shops-establishments-compliance-guide-47515.html/) | Online intimation for establishments with under 20 workers, home-based included | Nominal; confirm on the portal |
| Profession Tax (PTEC) | Annual state tax on the owner | ₹1,000 a year with no employees |
| GST | Not needed below ₹40 lakh turnover while all sales stay within Maharashtra | None until registered |

A housing society no-objection letter is worth getting for a home workshop. The fee figures come from secondary guides and the state schedule; confirm each on its portal.

### Climate

- **Monsoon.** Mumbai humidity reaches [81–85% in July and August](https://en.wikipedia.org/wiki/Climate_of_Mumbai). PLA filament absorbs moisture and turns brittle, so filament and cardboard are stored sealed with desiccant from June to September.
- **Heat.** PLA [softens above 60 °C](https://help.prusa3d.com/article/pla_2062), and lamps must use low-heat LEDs. The product page warns against leaving printed items in a parked car.
- **Chocolate.** Milk chocolate melts at [40–46 °C](https://www.easypost.com/blog/2024-02-05-chocolate-shipping-guide-6-simple-steps). Chocolates ship only to 1–2 day zones, dispatched Monday to Wednesday, and are switched off from March to June.

## Pricing engine

The bundle price is the sum of each item's bundle value, less one capped coupon, with delivery included. The same function runs in the browser for the live price and on the server at checkout; the server result is the one charged.

```latex
\text{price} = \sum \text{bundle value}_i - \text{discount}
```

```latex
\text{margin} = \text{price} - \sum \text{direct cost}_i - \text{packaging} - \text{delivery} - \text{payment fee}
```

Rules, applied in order:

1. Sum the bundle values. If the sum is below the minimum (₹999), checkout stays locked.
2. Add customisation surcharges (extra characters, larger size, rush slot).
3. Compute the largest discount that keeps margin at or above ₹500. Apply the coupon up to that cap.
4. If margin is still below ₹500 with no discount, keep checkout locked and suggest one more item. This catches bundles made only of low-margin items.
5. Round the price to end in 9.

Each printed item's bundle value is set so that it earns at least ₹100 of margin per print hour. The admin page shows margin per print hour for every order, since printer time is the scarce resource.

### Worked example (illustrative figures)

| Line | Bundle value | Direct cost | Print hours |
| --- | --- | --- | --- |
| Photo panel on LED base | ₹799 | ₹180 | 4.5 |
| Photo frame with print | ₹399 | ₹150 | 0 |
| Name keychain | ₹99 | ₹10 | 0.3 |
| Gift box | ₹249 | ₹90 | 0 |
| Packaging | Included | ₹30 |  |
| Delivery within Maharashtra | Included | ₹120 |  |
| **Total** | **₹1,546** | **₹580** | **4.8** |

At ₹1,546 and a 2% payment fee (₹31), margin is ₹935, or about ₹195 per print hour. Any coupon is capped at ₹440 on this bundle, the point where margin reaches ₹500. Bundle values sit at or below market prices: ₹99 against ₹100–200 for a name keychain, ₹799 against ₹799–1,399 for a personalised lamp, ₹249 against ₹200–400 for a gift box. Costs are estimates until each product is test-printed and quoted.

Each item's bundle value is shown on its card, on the bundle screen and on the invoice. Direct cost and margin are visible only in the admin page.

## Architecture and stack

The site is a static front end plus a handful of serverless functions, so hosting stays on free tiers at launch volume and the LLM is the only meaningful running cost. Free-tier limits should be confirmed on each provider's pricing page before launch.

| Part | Choice | Why |
| --- | --- | --- |
| Front end | Next.js or Astro, deployed on Cloudflare Pages | Fast static pages, free hosting that allows commercial use |
| API | Cloudflare Workers (5 to 8 small endpoints) | No server to maintain, pay per request |
| Database | Cloudflare D1 (SQLite) | Enough for catalogue, bundles and orders; no fixed fee |
| File storage | Cloudflare R2 | Product photos, uploaded customer photos, print files |
| Chat | LLM API with tool calling, smallest model tier, called only from the Worker | Key stays on the server; caps enforced in one place |
| Preview | SVG or canvas, and three.js, in the browser | Zero cost per preview |
| Print file | Parametric script run on your PC from the admin page's job sheet | No cloud compute |
| Payments | Razorpay (UPI, cards) | Standard in India, webhook confirms payment |
| Shipping | Shiprocket or a single courier account | Labels and tracking without custom integration at first |
| Notifications | WhatsApp click-to-chat link at launch, Business API later | No approval or fee needed to start |
| Admin | Password-protected page in the same app | Orders, job sheets, catalogue, coupons, spend meter |

Endpoints:

- `GET /catalogue`: products, tags and templates, cached at the edge.
- `POST /bundle/price`: authoritative price for a bundle and coupon.
- `POST /chat`: one chat turn; applies session and daily caps before calling the model.
- `POST /upload`: signed URL for a customer photo.
- `POST /checkout`: creates the order and the payment.
- `POST /payment/webhook`: marks the order paid and creates production jobs.
- `GET /order/:id`: public status page, opened by an unguessable link.

The bundle and the gift profile live in the browser's local storage until checkout. Only then is anything personal written to the database.

## LLM cost controls

Paid calls are spent only on shoppers who show intent, and a daily budget stops spend outright when it is reached.

| Control | Setting (starting value) | Effect when hit |
| --- | --- | --- |
| Intent gate for chat | Chat calls the model only after the shopper types a message | Chips and grid keep working with no model |
| Messages per session | 12 | Chat switches to chip questions and product cards |
| Reply length | Short replies, capped output tokens | Keeps each turn cheap |
| Catalogue in prompt | Compact catalogue cached with prompt caching; details fetched by tool | Lower input cost per turn |
| History | Last 6 turns plus the profile summary | Input does not grow with long chats |
| Rate limit | Per IP and per session, with a bot check on first message | Blocks scripted abuse |
| Daily budget | Fixed rupee amount set in admin | Chat button shows the chip quiz for the rest of the day |
| AI scene image | Bundle at minimum, 2 per session, own daily budget | Button hidden |

The admin page shows spend today, spend per order this week and chat-to-order conversion. If spend per order exceeds a set share of margin (suggested 5%), tighten the per-session cap first.

## Data model

Ten tables cover the store, the workshop and the spend caps.

| Table | Key fields | Notes |
| --- | --- | --- |
| products | id, name, tier, tags, direct\_cost, bundle\_value, mrp, gst\_rate, country\_of\_origin, effort\_min, print\_hours, supplier\_id, template\_id, stock, active | One row per sellable item |
| templates | id, preview\_type, text\_box, max\_chars, fonts, colours, print\_script | Drives preview and print file |
| suppliers | id, name, phone, lead\_days, min\_batch | Local outsourcing partners |
| sessions | id, profile\_json, created\_at | Anonymous; written at first chat turn or checkout |
| chat\_messages | session\_id, role, text, tokens\_in, tokens\_out, created\_at | Deleted after 90 days |
| orders | id, session\_id, name, phone, address, price, discount, coupon\_id, margin, source, reminder\_date, consent\_at, status, created\_at | Margin stored at time of sale |
| order\_items | order\_id, product\_id, customisation\_json, preview\_url, job\_status | One production job per row |
| coupons | code, type, amount, min\_bundle, valid\_from, valid\_to, max\_uses, used | One coupon per order |
| usage\_log | date, kind (chat or image), calls, cost | Feeds the daily budget check |
| settings | min\_bundle, margin\_floor, daily\_chat\_budget, daily\_image\_budget, delivery\_days | Editable in admin |

## Order operations and fulfilment

A paid order becomes one job per item, and the order ships when every job is done. The 5–10 business day promise is the sum of the slowest job, assembly and courier time.

Order status, as the shopper sees it:

1. **Paid.** Payment webhook received; confirmation sent.
2. **In production.** Print jobs are queued; outsourced items are added to the supplier's daily list.
3. **Assembled.** All items checked against the previews and packed; proof photo sent where applicable.
4. **Shipped.** Tracking link added to the order page.
5. **Delivered.** A review and referral code request follows two days later.

What the admin page provides:

- **Order list** with status, promised date and margin per order.
- **Job sheet** per item: preview image, customisation values, and the command or download for the print file.
- **Print queue** sorted by promised date, with total print hours queued against daily printer capacity.
- **Supplier list** per day: a copyable message per supplier listing names, photos and quantities.
- **Capacity guard.** When queued print hours exceed capacity for the delivery window, hero items show a later delivery date or "Sold out for this occasion".

Policies to state on the site: personalised items are not returnable; damaged or wrong items are remade or refunded on a photo sent within 48 hours; chocolates ship only in sealed packs and not in peak summer to hot regions.

## Instagram and WhatsApp channel

Instagram is where shoppers discover the store and the website is where they pay; Instagram's own checkout is [no longer available](https://www.shopify.com/in/blog/instagram-checkout), so every post and ad must land on a page that can take an order.

### What comparable sellers do

| Seller | How they sell | Terms |
| --- | --- | --- |
| [The Balloon Company](https://startuppedia.in/young-entrepreneur/with-rs-25000-this-maharashtra-woman-started-a-gifting-brand-with-her-sister-in-law-went-viral-for-unique-balloon-bouquets-clocked-rs-50-lakh-11126463) (hampers) | Orders through Instagram DM, no paid ads | Average order about ₹1,500–2,000; about 16 orders a day |
| [Housenama](https://housenama.com/pages/faqs) (personalised) | Own website | Prepaid only, no cancellation, 9–10 business days |
| [Macmerise](https://macmerise.com/policies/shipping-policy) (personalised) | Own website | No cash on delivery on personalised items; 2–3 days production plus 5–7 days delivery |
| [Lemonade India](https://lemonadeindia.com/pages/faq) (personalised) | Own website, WhatsApp-only support | 5–8 working days making plus 2–8 shipping |

### Design consequences

- **Prepaid only.** Cash-on-delivery orders are returned undelivered [37.5% of the time against 5.3% for prepaid](https://www.clickpost.ai/blog/ecommerce-rto-statistics-india), and a returned personalised item has no resale value. Checkout offers UPI and cards only.
- **Deep links per bundle.** Each starter bundle and occasion page has its own short URL and preview image, so a Reel or story links straight to it. The link-in-bio page lists current bundles.
- **Name in the link.** A link can carry the recipient name (for example `/b/bestie?name=Riya`), so a DM reply shows the shopper her own preview on arrival.
- **WhatsApp for questions, not orders.** A "Chat on WhatsApp" button sits on the customiser and bundle screens for doubts. The order itself is always placed on the site, so price, address and design are recorded once.
- **Free WhatsApp Business app first.** The API charges [per delivered message](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) and is needed only when volume makes manual updates impractical.
- **Making time and shipping time shown separately.** For example "Made in 2–4 days, delivered in 3–6 more". Each occasion page shows an order-by date.
- **Shareable preview.** The customiser has a share button that produces an image of the personalised bundle with the store's name, sized for a story.
- **Source tracking.** Links carry a source tag, and the order stores it, so cost per paid order is known per Reel, ad and referral.

### Content and calendar

- **Format.** Reels reach about [2.25 times as many accounts as single images](https://buffer.com/resources/data-best-content-format-social-media/); carousels earn the highest engagement. Use Reels of the print in progress for reach and carousels to show bundles.
- **Peaks.** Rakhi lifted large gifting platforms [two to three times](https://storyboard18.com/how-it-works/indias-top-gifting-platforms-eye-2-3x-rakhi-sales-surge-ramp-up-ad-spends-to-capture-over-3-crore-orders-78554.htm), led by personalised gifts and hampers. Valentine's buying is [last-minute](https://www.businesstoday.in/latest/trends/story/valentines-day-2026-48-rise-in-quick-commerce-orders-chocolates-perfumes-top-the-cake-says-report-515903-2026-02-12), which suits quick commerce, so the personalised cutoff date must be promoted early.
- **Repeat buyers.** About two-thirds of Rakhi orders on large platforms come from repeat buyers. The occasion reminder at checkout is therefore a phase 1 feature.

### Paid ads

Start with organic content and DMs; test ads only once the site converts. Meta customer acquisition cost across 200+ Indian brands rose from about [₹380 to ₹502 between 2025 and 2026](https://rizevault.razorpay.com/p/festive-season-2026-what-d2c-founders). At that cost a ₹999 order with a ₹500 margin earns nothing on the first sale, so paid traffic should be sent to bundles of ₹1,500 and above.

## Compliance in India

Two rules change the design: prices and the minimum order must be disclosed upfront, and GST registration is needed from the first order shipped to another state. These are planning notes, not legal advice; a chartered accountant should confirm the tax and food points before launch.

| Rule | What it requires | What the site does |
| --- | --- | --- |
| [Consumer Protection (E-Commerce) Rules, 2020](https://taxguru.in/wp-content/uploads/2020/07/Consumer-Protection-E-Commerce-Rules-2020.pdf) | Seller's legal name, address and grievance officer; return, refund, delivery and payment terms; total price as one figure with a break-up of delivery, handling and tax; complaints acknowledged in 48 hours | Footer and contact page carry seller details; five policy pages; the bundle screen shows the total with delivery and tax lines; every order gets a ticket number for complaints |
| [Dark pattern guidelines, 2023](https://www.barandbench.com/law-firms/view-point/ccpa-steps-in-to-curb-dark-patterns) | Bans 13 practices, including drip pricing, forced action, basket sneaking, false urgency, nagging and confirm shaming | Prices and the minimum order are visible before the bundle; nothing is pre-added; no countdown timers or fake stock claims; each suggestion is shown once and can be dismissed |
| [Legal Metrology (Packaged Commodities) Rules, 2011](https://www.khaitanco.com/sites/default/files/2026-03/Legal%20Metrology%20%28Packaged%20Commodities%29%20Rules%202011.pdf) | Online listings of packaged goods show maker, net quantity, MRP, country of origin and consumer care; a multi-product pack lists each item and quantity | Chocolates and diaries stay in original labelled packs with those details on the product page; the bundle screen and packing slip list every item |
| [FSSAI](https://fssai.gov.in/upload/uploadfiles/files/FAQs_Licensing_Registration_26_07_2022.pdf) | Reselling packaged food needs a registration or licence; sources differ on whether selling from your own website needs the e-commerce licence category | Chocolates are held back from launch until the category is confirmed on the FoSCoS portal; the licence number then appears in the footer |
| [GST, section 24](https://www.knowyourgst.com/gstlaw/the-central-goods-and-services-tax-act-2017/24-compulsory-registration-in-certain-cases-24/) | Registration is compulsory for any inter-state taxable supply of goods, whatever the turnover | Launch within Maharashtra only, with a pincode check at checkout; once registered, invoices list each item with its own rate, since a single-price hamper may be taxed at the highest rate among its items |
| [Digital Personal Data Protection Act and Rules](https://www.hlc.com/en/publications/indias-digital-personal-data-protection-act-2023-brought-into-force-) | Main duties apply from 13 May 2027: plain notice, affirmative consent, erasure when the purpose ends, breach reporting, parental consent for under-18s | Short notice and unticked consent box at photo upload and checkout; photos and chat erased 90 days after delivery; a delete-my-data request form; the chat states it is for adults |
| [Razorpay onboarding](https://razorpay.com/docs/payments/business-types-kyc-documents.md) | Sole proprietor: PAN, address proof, bank account, and two business proofs such as Udyam and GST certificates | Udyam registration done before applying; terms, privacy, refund, shipping and contact pages live before the gateway review |
| [BIS compulsory registration](https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-ii-registration-scheme) | Covers LED lamps, several luminaire types, LED modules, power adaptors and batteries; whether a self-assembled USB lamp is covered is unclear | Lamps use BIS-registered LED modules and ship without an adaptor or battery; a BIS-recognised lab is asked before lamps are sold in volume |
| Trademark and personality rights | Courts have stopped unlicensed celebrity merchandise, including photo frames | Personalisation is limited to the customer's own names and photos; terms bar brands, characters and celebrities; the job sheet flags orders for a manual check |

The dark-pattern guidelines and the personality-rights point rest on secondary summaries, and the official texts were not opened. The current FSSAI turnover threshold and the BIS position on USB lamps are unconfirmed.

## Build phases

Phase 1 alone is a working store; the chat and AI images are added only after real orders prove the bundle model. Christmas 2026 is 12 days away and inside the delivery window, so the first target occasion is Valentine's Day, 14 February 2027.

Before phase 1 starts: Udyam registration, the Shop Act intimation and profession tax enrolment, the payment gateway application, test prints of every launch product, and product photography.

| Phase | Scope | Done when |
| --- | --- | --- |
| 1. Store (about 3 weeks) | Home grid with chips, customiser with template and 3D text preview, bundle bar, pricing engine with minimum and margin floor, guest checkout with Razorpay, order page, admin order list and job sheets, starter bundles with share links, policy pages and seller details, occasion reminder, 8 to 12 products | A stranger can order a three-item bundle on a phone and you can produce it from the job sheet |
| 2. Selling aids (about 2 weeks) | Style-matched suggestions, coupons, chat concierge with caps and spend meter, abandoned-bundle message | Chat-assisted sessions convert better than chip-only sessions at an acceptable spend per order |
| 3. Scale (ongoing) | Photo products, AI scene images behind the gate, referral codes, WhatsApp Business API, capacity guard, more suppliers | Print queue and supplier lists run without daily manual tracking |

Measure from day one: visit to first customisation, customisation to bundle, bundle to minimum reached, minimum to paid, average bundle price, margin per order, LLM spend per order.

## Risks and open questions

The largest risk is customer acquisition cost: at about ₹500 per paid-ad customer, a ₹999 order earns nothing on the first sale. Organic Instagram content, bundles above ₹1,500 and repeat purchases through occasion reminders are the mitigation.

| Risk | Effect | Mitigation |
| --- | --- | --- |
| Commodity keychain pricing | Shoppers compare against ₹100–200 keychains elsewhere | Keychain priced at market level and sold only in bundles; lamps and bundles carry the margin |
| One printer | About 60 hero bundles a month at most; a festival rush breaks the delivery promise | Hero panels under 5 hours; full lamps in limited slots; boxes bought, not printed; second printer once orders pass about 40 a month |
| Preview differs from product | Complaints and remakes | Templates limited to tested fonts and lengths; proof photo before dispatch |
| Supplier delay | One late item holds the whole bundle | Stock bulk fillers; two suppliers for photo prints; lead time per product in the promise |
| LLM abuse or runaway spend | Budget burnt with no orders | Caps and daily budget described above; chat off by default until phase 2 |
| Customer photos and chat text | Privacy obligations | Store only after add-to-bundle; delete 90 days after delivery; short privacy notice at upload |
| Minimum too high | Single-item shoppers such as Jaya drop off | Test ₹799 against ₹999; pre-built starter bundles one tap away |

Open questions:

- [ ] Minimum bundle value: ₹799, ₹999 or higher?
- [ ] When to register for GST and open delivery beyond Maharashtra.
- [ ] Real direct cost, print hours and effort minutes for each launch product.
- [ ] Hours a day the printer can run at home, and the order volume that triggers a second printer.
- [ ] Proof photo before dispatch: for every order or only above a set value?
- [ ] GST registration or home-state-only launch; FSSAI category for reselling chocolates from your own site; whether USB lamps need BIS registration. Confirm with a chartered accountant, the FoSCoS portal and a BIS-recognised lab.
- [ ] Which LLM provider and model, and the daily chat budget in rupees.
- [ ] Brand name, domain and photography for the launch products.
