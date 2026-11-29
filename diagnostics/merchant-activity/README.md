# COM-INS-001 merchant activity and address review

Baseline [8e1d0b3](https://github.com/ccam22430/buuurt-maquettes/commit/8e1d0b3). Roll back with a revert of the feature commit and a GitHub Pages rebuild. The previous draft identity and storage keys remain present.

## Implementation

- `revue/com-ins-001.html` collects the precise activity and existing address or market fields. It removes the manual district, free adjacent zones and paid extension information. It still uses shared registration progress.
- `revue/merchant-activity-catalog.js` is the trilingual catalogue of ten approved categories, 36 sample activities, translations, aliases and stable IDs. Search ranks local exact and prefix matches ahead of translated or alias matches. Accents, case and separators are normalized. `merchant-activity-field.js` and `.css` render the field, suggestions and explicit custom classification.
- Custom classification uses local keyword rules. An ambiguous or unknown activity gets no preselected category. The merchant confirms or corrects the proposed category. The original custom wording remains intact.
- The existing session draft separately stores `category`, `activityId`, `activityTitle`, `activityNames` and `customActivity`. Known legacy DIY and bakery/pastry categories map to specific activities. Historical category and geographic fields are retained. A legacy “other” description is retained and requires explicit classification, with no guess.
- `revue/merchant-registration-location.js` reuses free PDOK Locatieserver address suggestions. Manual address entry only attaches a match if its full normalized address is unique among the returned records. An address edit clears its previous attachment and a request token prevents stale responses. Amsterdam territory uses the same official municipal polygons and point-in-polygon implementation as BUUURT's map review. A missing or ambiguous response leaves the draft unattached and the existing required-field checks apply. The market keeps the existing required schematic pin, while the geographic attachment uses the official Albert Cuypstraat street centroid. The centroid is not a verified stand coordinate.
- `revue/com-ins-002.html` and `003` preserve the DIY placeholder behavior via the stable activity ID. `004` displays the precise activity and official resolved location. `005` loads the same progress dependencies for direct access guards. `merchant-registration-progress.js` uses the shared catalogue validator and keeps the same progression presentation.
- `revue/com-pub-spon-geography.js` and the two Amsterdam GeoJSON files were copied byte-for-byte from BUUURT's geographic review. No publication, tariff or extension rule changed. COM-INS-004 is the only profile display in this repository that consumes the registration draft.
- `scripts/test-registration-browser.cjs` uses the new activity selection entry point for the existing regression flow.

[PDOK Locatieserver](https://www.pdok.nl/restful-api/-/article/pdok-locatieserver) supplies BAG address coordinates and official administrative fields. [Amsterdam geometry](https://maps.amsterdam.nl/gebiedsindeling/) is the existing CC0 municipal area/wijk snapshot. Outside Amsterdam the component uses the CBS attributes returned by PDOK.

## Test results

| Cases | Results |
| --- | --- |
| CAT-01–05 | “Boul”, “coiffe”, fleuriste and accent-free “patis” returned the appropriate activities. The precise activity and parent were stored separately. |
| CAT-06–10 | Entered the sewing-machine repair example, received a local suggestion, corrected and confirmed it. Custom wording survived a language change. Switched back to a catalogue activity and verified it after navigating back. |
| CAT-11–14 | Preview showed “Boulangerie”. Verified exactly ten categories, migrated the legacy bakery record with its original fields, and blocked Continue after clearing the activity. |
| GEO-01–03 | Confirmed absence of the old geographic fields and extension UI. |
| GEO-04–07 | Chromium used real PDOK responses relayed by the test harness. Dolores's address resolved to Amsterdam / Borgerbuurt with a municipal wijk ID. An unknown house number cleared the attachment, and restoring the real number recomputed it. Market selection remained disabled until a pin, and PDOK returned the expected street attachment. |
| GEO-08 | Targeting rules and assets in the sponsor recipe were untouched. The new location uses the same official Amsterdam territory files. A production delivery run was outside this static review. |
| PROG-01–03 | Verified 25% at Visuels and the complete flow to the 100% confirmation, including returning to the activity and retaining the selection. |

Mobile Chromium used touch emulation. FR, NL and EN passed at widths 360, 375, 390, 414 and 430. Text input and suggestions, touch selection and closing, header/progress adjacency, one Back link and horizontal overflow were checked. No physical phone or live production account was used. No external classification API was called.

[Initial French mobile view](01-initial-fr.png) · [Searching](02-search-fr.png) · [Selected bakery](03-selected-fr.png) · [Profile preview](04-preview-fr.png)
