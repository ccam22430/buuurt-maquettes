# GOV-2026-001 — Merchant registration acceptance

Scope: isolated static BUUURT review, COM-INS-001 to COM-INS-005. Sponsor review is a read-only compatibility check. Technical responsibility remains with Armanoïde. Baseline: `d8f953e102102203d97b21b759d95ee71256618e`. The commit containing this report is the source delivery commit.

The procedural gate covered the approved registration rules, relevant decision register and GOV-2026-001 recovery ticket, draft repository governance, existing acceptance suites and sponsor reference artifacts. Product validation, live launch and decisions on new business rules remain with the designated owners. There was no privileged data, paid service, live purchase, integration into the administrator application, or production deployment.

## Page-by-page findings

| Step | Acceptance verified | Evidence |
| --- | --- | --- |
| COM-INS-001 — Basic information | Initial 0%, required fields and explicit errors, focus, localized tactile bakery selection, stable category IDs and ten categories, exact PDOK address matching, market pin, stale responses and offline provider. A failed validation does not change progress. | [Screenshot](fr-390-001.png), [geography evidence](geography.json) |
| COM-INS-002 — Media | 25%, optional logo/cover upload, reopen, edit, fallback and rollback of an individual image, draft storage and conditional navigation. | [Screenshot](fr-390-002.png) |
| COM-INS-003 — Business profile | 50%, hours and required contact feedback, compact country selector, E.164 normalization, invalid numbers and email, FR/NL/EN persistence, optional personal introduction and portrait isolation. Pending account e-mail follows the existing review rule. | [Screenshot](fr-390-003.png), [contact log](merchant-contact.log), [form log](merchant-form-feedback.log), [introduction log](merchant-introduction.log) |
| COM-INS-004 — Confirmation | 75%, draft preview, allowed edits, two image modes, all eight introduction combinations with no blank section, public vs private information boundaries. | [Screenshot](fr-390-004.png) |
| COM-INS-005 — Completion | 100% with no personal introduction, one Back control, refresh, restart and prevention of direct step bypass. | [Screenshot](fr-390-005.png), [full registration log](registration-final.log) |

Chromium ran the complete 390 × 844 touch workflow, with FR/NL/EN layout coverage at 360, 375, 390, 414, 430, 768 and 1280 px. Live PDOK records were relayed into Playwright to separate the external provider from the Cloud browser transport. The endpoint returned HTTP 200 and a permissive CORS response for the Pages origin. Network outage was simulated separately. Real iPhone/Safari and Android input pickers and keyboards were outside the available hardware coverage. The revised release was also exercised locally in its isolated repository subpath.

## Technical anomalies corrected

- **GOV-GEO-01.** Old autocomplete results could survive changes to the city or other parts of the address. Changed city triggers a fresh query. Editing street number, addition or postcode invalidates the previous suggestions and any in-flight suggestion response.
- **GOV-GEO-02.** A point exactly on a municipal geometry edge could be treated as a unique match when only one feature contained that edge. Such a point now keeps the official PDOK attachment without assigning an ambiguous municipal territory, consistent with the stricter sponsor boundary handling. Non-finite and out-of-range coordinates are discarded at the boundary of the geographic adapter.

The tests cover Amsterdam (including a suffix), two peripheral municipalities, rural Graft, Albert Cuyp market, incomplete and contradictory address entries, wrong house number, an exact geometry boundary and provider outage. The market coordinates are those of the official street centroid and are not surveyed stand coordinates.

## Sponsor compatibility and CIO decisions

- Read-only comparison against the live repository reference of `buuurt-recette` at `1cf1cae11e0e2c9bd9c2a5047e574133d97acdd2` reconciled the Dolores and Graft coordinates, the urban **1 / 3 km** and rural **5 / 10 km** defaults and inclusivity at the thresholds. The review sponsor engine still uses independent fixture profiles. No application bridge was found from the newly entered onboarding draft to that engine. Dynamic assignment of defaults and real QR delivery for a newly registered merchant cannot be declared end-to-end verified.
- CIO decisions required before declaring live geographic onboarding ready: 1. Confirm the authoritative shop identity and municipality/shop configuration source for the hand-off to publication. 2. Confirm what happens at publication when address verification is unavailable or the address is on an ambiguous edge. A completed-form draft may currently proceed without an attachment under the existing review rule. 3. Confirm the permissible coordinate source for market stalls when the existing street-level proxy is insufficient. No radius, polygon, geo rule or commercial rule was changed.
- The documented workflow in the static mockups is evidence for review, not production verification, identity proof, email delivery or an actual publication.

## Reproduction and rollback

From the source checkout with Chromium, Playwright and curl available:

```sh
python -m http.server 3852 --bind 127.0.0.1
node scripts/test-registration-browser.cjs http://127.0.0.1:3852/revue/
node scripts/test-merchant-contact-browser.cjs http://127.0.0.1:3852/revue/
node scripts/test-merchant-form-feedback-browser.cjs http://127.0.0.1:3852/revue/
node scripts/test-merchant-introduction-browser.cjs http://127.0.0.1:3852/revue/
node scripts/test-registration-geography.cjs http://127.0.0.1:3852/revue/ /tmp/gov-geography.json /path/to/buuurt-recette
```

The isolated Pages directory can be rolled back by reverting only its publication commit in `buuurt-recette`. The source correction is on an independent review branch. Reverting it requires no data migration.
