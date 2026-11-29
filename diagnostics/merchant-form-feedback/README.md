# Merchant registration form feedback

Baseline: `78614ae07e8d0a5a572dad66bfe5cf5f0af6def3`. The delivery commit is the commit containing this report. Work is scoped to the review library.

## Implementation

- COM-INS-001 validates the existing identity, activity and applicable location fields before starting the asynchronous geographic lookup. A Dutch postcode must have four digits and two letters, with an optional intervening space. PDOK is still used for geographic enrichment and is independent of the format check.
- COM-INS-003 checks description, each opening day and any currently expanded invalid schedule controls, telephone and administrative email. Optional email format feedback uses the same field presentation. Optional fields left blank and private email confirmation status do not prevent registration. COM-AUTH-003 uses the same feedback for the simulated signup email and password. Optional media and summary/completion steps keep their existing workflows.
- `merchant-form-feedback.js` and its stylesheet centralize FR/NL/EN messages, field styling, accessible descriptions and focus/scroll. Screens supply the current validation state. The same state-based rules control registration progress, so failed attempts never advance it. The inline error appears next to its field; the action remains available; correcting one field clears only that field's error; the first correction target is scrolled into view and focused. Language switching inside the same registration page retains draft and submitted validation state.
- Permanent form rule: only applicable fields may gate progression. Keep the primary action available, show all actionable errors inline after an attempted validation, link descriptions programmatically, and scroll to the first error. Reuse this pattern when editing other BUUURT flows. Leave untouched forms out of this change.
- The phone control uses a local disclosure button, 44 px aligned controls and a full-width search panel. It shows the flag, calling code and down chevron when closed. The existing libphonenumber rules, E.164 format and country recognition remain the source of truth.
- Vendored [flag-icons 7.6.0](https://www.npmjs.com/package/flag-icons/v/7.6.0) 4:3 SVGs for libphonenumber countries, with MIT [license](../../revue/vendor/flags/LICENSE). Ascension and Tristan da Cunha use the upstream `sh-ac` and `sh-ta` graphics. No runtime flag service or new paid dependency.
- Main runtime changes are `revue/com-auth-003.html`, `revue/com-ins-001.html` and `revue/com-ins-003.html`, `revue/merchant-auth-review.js`, `revue/merchant-contact.css`, `revue/merchant-phone-field.js`, `revue/merchant-form-feedback.{js,css}` and `revue/merchant-registration-progress.js`. COM-INS-002, 004 and 005 only update the shared asset version. Browser scripts under `scripts/` and the fixtures in this directory document acceptance.

## Acceptance evidence

| Cases | Chromium checks |
|---|---|
| TEL-UI-01–04 | NL flag image decodes; compact +31 button; search opens; France/+33 and flag update; equal 44 px height and aligned top edge; no overflow. |
| TEL-UI-05 | Structural validation, default NL, national and international entry, E.164, country detection, persistence and translated feedback. |
| FORM-01–05 | Blank initial view has no errors; click lists every active missing field; first invalid input gets focus; one correction removes only its error. |
| FORM-06–10 | Optional fields omitted; switching to market clears address errors and requires a market/position; invalid postcode blocks; valid details move on; drafts preserved. |
| FORM-11–14 | Error messages switch with language; no progress added by failure; back navigation and registration/contact regressions replayed. |

Commands with Chromium and Playwright available and the repository served as static files:

```sh
node scripts/test-merchant-form-feedback-browser.cjs http://127.0.0.1:3841/revue/ diagnostics/merchant-form-feedback
node scripts/test-registration-browser.cjs http://127.0.0.1:3841/revue/
node scripts/test-merchant-contact-browser.cjs http://127.0.0.1:3841/revue/
```

15 mobile configurations cover FR/NL/EN at 360, 375, 390, 414 and 430 px, with desktop regression at 1280 px. The suites check native input hints and browser focus on touch-enabled emulation. The OS keyboard, assistive technologies on hardware and Safari iOS on a physical device remain to be tested. The pending email/verification and publication gates are simulated review functionality.

French 390 × 844 screenshots: [telephone](01-telephone.png), [country picker](02-pays.png), [errors after Continue](03-erreurs-obligatoires.png), [corrected form](04-apres-correction.png).

## Rollback and delivery

Revert the delivery commit, push the revert to the branch serving the review library, then check the rebuilt Pages assets. The existing draft schema is preserved. The checkout and browser suites verify the local site. The managed network may deny direct requests to the public GitHub Pages host, which is a separate deployment check.
