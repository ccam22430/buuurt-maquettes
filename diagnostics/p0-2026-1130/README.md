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
