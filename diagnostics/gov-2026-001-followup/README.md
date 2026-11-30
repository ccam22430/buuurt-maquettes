# GOV-2026-001 follow-up

Source baseline: `837c212`. Armanoïde retains technical responsibility. The mission remains open.

## Working changes

- Interactive demo has its own identity, address, description, contact and schedule draft. The standard draft is separate. COM-INS-004 shows entered values after the first save, and fixture-only links remain informational for a fresh example. Logo, cover and portrait keep their existing browser stores.
- The explicit HAB-FICHE-001 preview projects the entered name, activity, description, address, territorial fields, telephone, opening hours and images. It removes shop-specific example actions and offers from that preview. Unverified public email and private email are excluded. The untouched default HAB-FICHE-001 still displays the existing fictional record.
- The confirmation step stores a dedicated session snapshot only when both mandatory onboarding checks pass. The review dashboard and offer editor use that snapshot. Each sponsored draft receives a distinct ad ID.
- In the isolated release only, the sponsor adapter adds an explicit route from the normal offer editor to the existing map. The unchanged map engine takes its centre directly from the matching confirmed BAG address. The adapter accepts an Amsterdam address with a unique mapped wijk and checks the address signature. A missing or mismatched record fails without showing a different merchant. Existing fixture routes stay available.
- The existing Amsterdam default and city overrides are handled by the same radius engine. The adapter scopes shop exceptions to the registered identity. The rural defaults remain in the unchanged engine, but this particular map uses Amsterdam wijk coverage, so it cannot validate live rural coverage. Capacity, purchase and new extension requests on this registered review path require application services and therefore remain unavailable there.

## Evidence and gaps

- The Chromium handoff suite uses the real BAG coordinates of Jan Pieter Heijestraat 89, distinct from the two pre-existing sponsor references. It covers both standard and demo flows, reload, required profile fields, photo persistence, public/private separation, confirmation, the dashboard, creating an offer and the map. The capture is numerical and compares both recorded coordinates and the rendered pin against the map centre.
- The standard registration, merchant contact and optional introduction suites run separately. No campaign or payment was made. The draft is a browser review record and no real account access or administrative entitlement is granted.
- The latest validated grouped-hours specification was not found in the existing source, attachments, reference CCFD, central register, journal or issues searched. Current source has a day-level editor with a copy-to-other-days action. It can retain and display saved schedules. An exact reference is needed before replacing this UX.
- Market street centroid is a reference location only. Existing format-valid/unconfirmed addresses can finish onboarding. Their sponsor map remains unavailable in this isolated integration. The alternatives for CIO review are a verified BAG establishment address, a verified stall position with known accuracy, or a separate administrative review of a pending attachment. No policy or commercial rule is added.
- WebKit download was rejected by Cloud egress for its official hosts. An instance-only network allowance was proposed through Cloud settings. The confirmation did not complete. Public Pages requests face the same host restriction. GitHub Pages public rendering and WebKit need a dedicated verification follow-up.

## Repeat

Serve the isolated directory and call `node scripts/test-registration-handoff.cjs http://127.0.0.1:3857/revue/`. Set `BUUURT_BROWSER=webkit` after installing the matching Playwright binary. The package uses the published sponsor baseline with an overlay applied by `scripts/overlay-registered-sponsor.py` only inside the isolated copy. No production files are changed.

## iPhone feedback follow-up

- The five registration screens use the same visible Back link before the page title. The dashboard preview returns to completion.
- PDOK fuzzy matches are filtered by contiguous street-name prefixes and the city when entered. “Joris Iv” can find Joris Ivensstraat. “Joris Vannes” yields no unrelated suggestion, including Amsterdam Rijnkanaalkade. Exact registered-address validation remains unchanged.
- Newly opened days require explicitly entered time slots. Existing committed hours are preserved. The Chromium handoff verifies a blank time slot at first selection, then checks that 10:00–17:00 entered in the form survives in both previews. The grouped-hours redesign remains pending the validated specification.
