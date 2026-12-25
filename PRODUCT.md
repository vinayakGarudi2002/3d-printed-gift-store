# Aayam

The shop lists Story Circles, Business Cards, Shoji Lamps and Photo Lithophanes, all in black and white, plus a custom request that we accept, send back for changes or decline with a reason. The notes below describe the Story Circle, our first product.

A visitor in Maharashtra wants a physical reminder of a person, relationship or experience. Our first product is a black-and-white 3D-printed Story Circle with a stand, from ₹799. The goal is a private quotation request with artwork and district, followed by a decision on WhatsApp.

Visitors may arrive with artwork or start from The Passion Circle, Better Together, My Little World or a blank prompt. Keep prompts and previews local until submission. Ask for mobile and password at submission or when opening My Stories. A mobile number is unverified until a future verification step. Keep the file through authentication and retry.

Preserve revisions on one reference. Collect half after approval, price agreement and location confirmation, then verify the balance before dispatch. Treat review, agreement, payment, printing and delivery as separate facts. See README.md for setup and supabase/README.md for operations.

## External STL conversion requirements

Keep source artwork flat. At 150 mm diameter, check for strokes below 1.2 mm and gaps below 1 mm before conversion. Build a solid 3 mm white disc and raise the black artwork by a configurable 1.6 mm by default, giving a maximum thickness of 4.6 mm.

Round only upper artwork edges. Use a configurable radius of 0.35 mm by default (target 0.3–0.4 mm). Reduce or omit rounding locally wherever it would cause intersections, close letter openings or erase narrow details. Avoid global bevels. Set the radius to zero for flat relief.

Before printing, verify a watertight mesh without self-intersections. Preview the slice with a 0.4 mm nozzle, check lettering and fine details against the source, and confirm one manual white-to-black change after the 3 mm base, before the first artwork layer.
