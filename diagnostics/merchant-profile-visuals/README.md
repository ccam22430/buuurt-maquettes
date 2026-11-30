# Required merchant profile visuals

Scope: isolated BUUURT registration and profile review. Technical responsibility remains with Armanoïde. Source baseline: `bccc545`.

- COM-INS-002, COM-INS-004 and the resident profile preview resolve logo and cover independently. Each uses a decodable custom image when one exists and a category default otherwise. Ten approved categories have separate stock images and pictograms. Florist and fishmonger activities have more specific assets. Images are generic illustrative assets without store branding. Temporary empty or corrupt uploads cannot satisfy the visual requirement on their own.
- COM-INS-002 identifies default and custom images and supports individual reset. Category changes recalculate only defaults. Custom files remain in the existing tab-scoped IndexedDB storage and are independent of the portrait.
- COM-INS-002 uses a profile mode of the existing COM-PUB-003 photo screen. Camera input, import, preview and local retouch run through that shared flow. The profile only saves the selected image to its own slot. The ad gallery and ad mode remain separate. Retouch is a local pixel operation and “AI” generation in the recipe selects prepared generic visuals, with no external call or fee.
- Stored files are checked before replacing a custom image. A broken or missing custom image returns to fallback. The Visuels step and profile confirmation check that both effective images can be decoded. If a required asset is missing, the review blocks continuation.
- Covers are neutral stock illustrations generated for the review, with no shop name or real merchant identity. The ten category assets and two activity overrides live in `revue/data/merchant-visuals/`. SVG logos are simple category pictograms.

## Verification

The dedicated Chromium suite covers the four default/custom combinations, separate reset, category change with and without custom media, all category templates, corrupt image fallback, reaching the next step on defaults, broken fallback gating, reuse of the camera control, retouch and local AI simulation, storage isolation from ads, and merchant/resident previews. It checks FR/NL/EN at 360, 390, 430 and 1280 px. The existing browser registration, contact, introduction and grouped opening hours suites were reused.

Run `node scripts/test-profile-visuals-browser.cjs http://127.0.0.1:3868/revue/ diagnostics/merchant-profile-visuals` against the static checkout. Chromium exercises the camera input control and file injection, while native camera capture and Safari on physical iPhone remain outside this run. Browser review storage has no backend publication or account synchronization.

Rollback: revert the isolated recipe publication and the corresponding source review commit. No migration is required. No production deployment is part of this delivery.

[Logo par défaut à 390 px](390-fr-defaults.png) · [Couverture illustrative à 390 px](390-fr-cover.png) · [Résultat de la recette Chromium](chromium.log)
