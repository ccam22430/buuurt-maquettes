# BUUURT P0-2026-1130

Status: in development on `p0/2026-1130-smart-registration`, based on merchant review `29b6bb9` and recipe `5cd6681`. Mission scope is COM-INS-001 through 005. No production release or provider spend is authorized.

## Acceptance contract

- Start with the merchant name. Ask for one distinguishing detail when necessary. Require explicit candidate confirmation and offer manual entry immediately.
- Preserve the existing registration, market and language paths, validated categories, grouped hours and default visuals. Preserve user edits when switching language or returning to an existing draft.
- Verify NL, EN and FR, five viewport sizes, and success, empty, ambiguous, unavailable and slow states. Measure the 60-second target under representative conditions only once live coverage is demonstrated.
- Use only approved merchant sources with demonstrated access and reuse rights. Use PDOK for address validation. Treat any demonstration dataset as simulated.
- Keep account and ownership enforcement on the server. No production identity store is present on V1 main. The merchant lab has fixture accounts, server-managed teams and profile editing, with no production onboarding service.

## Baseline

References reviewed: the CCFD v0.46, central register, project journal, GOV-2026-001 registration proofs, GOV-UXI-001/002 at V1 `8b249b6`, and the smart-registration decision in recipe branch `uxi/com-ins-001-smart-registration` at `e31cb69`. That branch records the approved source priority: official merchant website, Google Business, official Facebook. OSM and PDOK are not approved merchant discovery sources.

All three working trees were initially clean. V1 main at `e75f229` passes 16 Python tests. Merchant lab `8385422` offers a separate fixture server. Chromium and Playwright are installed. Concrete Leaflet, PDOK address search, OSM tile and Google Fonts CSS requests returned HTTP 200. Existing Pages verification from the workspace encountered a proxy 403.

Next action: implement the search-to-draft path in the isolated review and verify it with explicit simulated data. Proceed with real source activation only once access, reuse and pilot coverage are established.

## Candidate and recovery

- UI implementation: `bb186c3dd265032cf4183593bc885bf7d94736bd`, [source draft](https://github.com/ccam22430/buuurt-maquettes/pull/20).
- Recipe package: `2254a4b7849ddd71d5e6cdf9f0f8ed4085d0d21b`, [recipe draft](https://github.com/ccam22430/buuurt-recette/pull/1). The three deployed files in the package come verbatim from the source commit. Both branches are `p0/2026-1130-smart-registration`.
- Scope: `revue/com-ins-001.html`, `revue/merchant-discovery.js`, and `revue/data/merchant-discovery-demo.json`. The later steps reuse the existing review, including the approved ten-category catalog, grouped hours, defaults and optional personal introduction.
- State and rollback: the first screen uses the existing session draft. Confirmation records the fixture ID, retrieval time, initial values, changed field names and identity changes. Existing drafts and targeted edits open the editor directly. No new backend operations or migration. Reverting the source change and recipe commit removes the demonstration.
- Qualification: recipe served locally on 8000. Port 8001 was occupied by a service requiring bearer authentication, so the mockups were served on loopback port 8011. The requested environment setup script and Start skill were not located. Playwright and Chromium worked with the existing installation. Leaflet, PDOK search, PDOK WMTS capabilities, OSM tiles, Nunito CSS and the actual Nunito font each returned 200 on a concrete resource.

## Matching and coverage

Search normalizes case, accents and punctuation. It considers substrings and a single insertion, deletion or replacement for a query of at least five characters. The small fixture list has no confidence scoring. All matches require confirmation. Multiple results show distinguishing address information with an optional locality or street filter. Missing fields remain blank. Only the explicit confirmation writes the candidate to the draft. Starting manual entry aborts any outstanding fixture request.

| Source | Finding and decision |
| --- | --- |
| Official merchant websites | Public discovery identified candidate official sites for [Fort Negen](https://www.fortnegen.nl/), [Vishandel Mop](https://www.vishandelmop.nl/contact), [Konya Etliekmek](https://www.konyaetliekmek.nl/), [Koffie en Lekkers in De Rijp and its Graft location](https://koffieenlekkers.nl/) and [Bakkerij Jonker](https://www.bakkerij-jonker.nl/). This is a manual spot check. Sites can contain addresses, contact details and hours with varying completeness. There is no common name index, quota or reuse grant. Dolores was visible in third-party listings but an approved source and reuse rights were not established. Nothing from this spot check was imported. |
| Google Business Profile | Its API operates on managed accounts and is not a public national discovery index. [Location API scope](https://developers.google.com/my-business/content/location-data). |
| Google Places | Text Search can find public establishments. Requested fields determine the SKU. The published Text Search Pro allowance is 5,000 requests, compared with 1,000 for Enterprise, followed by tiered prices. Content storage and attribution are restricted. A free allowance does not authorize billing or permanent copying into merchant drafts. No key, service activation or usage. [Search](https://developers.google.com/maps/documentation/places/web-service/text-search), [billing](https://developers.google.com/maps/documentation/places/web-service/usage-and-billing), [pricing](https://developers.google.com/maps/billing-and-pricing/pricing), [reuse policies](https://developers.google.com/maps/documentation/places/web-service/policies). |
| Official Facebook pages | Public page discovery requires an app review for the relevant access. Availability, rate limits, reuse and Dutch coverage remain unverified for BUUURT. [Meta app review](https://developers.facebook.com/docs/resp-plat-initiatives/appreview/tutorial/rejection-guide/). |
| PDOK | Real address verification passed. The test of the reference merchant name returned geographic matches, with no demonstrated business identity. PDOK is used for address and territory only. |
| OSM, Dutch open data, municipal datasets and KvK | Workable subjects for investigation, but outside the approved discovery source list. OSM has mapping/attribution and public search usage limits. Municipal licensing and coverage vary. KvK is a registry with API access terms. No service activated. [OSM search policy](https://operations.osmfoundation.org/policies/nominatim/), [KvK APIs](https://www.kvk.nl/producten-bestellen/kvk-api/). |

No operational provider was selected. Address tests and manual spot checks cannot establish live merchant coverage. No commercial source expense was incurred.

## Integration and release gates

- Private V1 main has no runnable registration or production identity service. Its existing merchant lab already resolves fixture memberships on the server. The discovery module is reusable on the current web screens, but the lab does not create verified merchant accounts or support ownership claims and duplicate checks for onboarding.
- No live enrichment of business contact, description, images or hours. The existing editors are available and the review draft is scoped to the tab. Existing role controls were exercised separately in the fixture server. Final creation, ownership, duplicate prevention and cross-account isolation for new registrations require a server onboarding path and real authentication and storage.
- A procedural review checked mandate, data exposure, costs, scope, rollback and test evidence. No authenticated independent UXI/Veritas sign-off or automated Gatekeeper pass. The QG-001 checker in the isolated quality branch is not a deployed gate. No merge, expense or production deployment. GitHub Pages for this recipe uses main and the Pages endpoint returned a proxy 403 in this workspace.
- Proposed CIO trial after approval and publication: open the versioned French entry in the manifest on a phone. Search for Café Juliette and confirm, correct one field, proceed to the default visuals, add the remaining mandatory details, review and reach 100%. Search for Bakkerij De Korenaar separately and filter on Graft. Start manual entry for a market or unknown business.
- Exact next actions: obtain UXI and Gatekeeper disposition on the recipe draft before publishing the simulation. For live pilot work, establish reuse rights and a merchant access path for an approved source. Qualify real identity and storage on the existing V1 lab lineage before proposing the onboarding integration.

## Verification evidence

- V1 main: `python -m unittest discover -s tools/skills_directory -q`, 16 passed. V1 merchant lab: `node --test app/merchant/merchant.test.cjs app/sponsor/inventaire.test.cjs`, six passed using fixture data and the local service.
- Candidate recipe: `node scripts/test-merchant-discovery-browser.cjs http://127.0.0.1:8000/gov-2026-001/revue/`, passed at 320×568, 390×844, 430×932, 768×1024 and 1440×900. Coverage includes exact, incomplete and misspelled names, language changes, homonyms, locality filter, no result, missing fields, service failure, timeout, late response after manual entry, market fallback, corrections and the five-step path through confirmation with default media. Merchant discovery, delays and failures use simulated data. Chromium viewport coverage is not physical phone testing.
- Existing grouped hours, profile visuals and optional introduction suites passed. The baseline and recipe handoff suites passed through public profile, dashboard, sponsored offer and registered map. The isolated source snapshot initially timed out at the sponsor handoff, which passed on the recipe package and its unmodified baseline.
- Geography suite passed with fifteen real PDOK requests relayed through curl, plus unavailable and ambiguous scenarios. It exercised addresses, market geography and the page integration. Its optional separate sponsor fixture comparison was not available. The handoff suite exercised the sponsor route separately.
- The initial functional portions of registration, contact and validation feedback passed. Some extended viewport runs were stopped at the test-run deadline. All three suites then passed against the exact recipe package with external HTTPS requests intercepted. Registration layout passed at 360, 375, 390, 414, 430, 768 and 1280 px. Contact and form feedback passed at 360, 375, 390, 414 and 430 px in FR, NL and EN. The five versioned recipe pages and both discovery resources were served successfully by the local recipe.
- Six required values in the initial manual address form become one typed value for the complete fictional candidate, saving five manual entries in that example. It takes one search action and one explicit selection before review. No representative elapsed-time or conversion measurement.
- Live discovery and enrichment, closed or moved business resolution, duplicate prevention for new registrations, and verified merchant ownership remain pending. The separate server tests do not establish those protections for COM-INS.
