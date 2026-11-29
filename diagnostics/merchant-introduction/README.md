# Optional merchant introduction

Baseline `c6b26395d667b6f05de437010aa6b8e9eb126e15`. The commit containing this report is the delivery commit.

## Scope and behaviour

- COM-INS-003 offers an optional first name, portrait and free-form biography directly after the shop description. Localized consent copy identifies the public destination. Editing from COM-INS-004 preserves step progress and returns directly to the preview.
- COM-INS-004 and HAB-FICHE-001 share one conditional renderer. It trims textual fields at display time, uses text nodes, shows only decodable portraits and creates the heading, edit controls and layout only when at least one field is populated. A fully empty section has no layout box.
- Durable design rule: an unset public optional section disappears with its heading, controls, border, placeholder, separator and spacing. Use the same renderer or conditional mounting pattern for future optional sections.
- Text follows the tab session. Images reuse the same browser IndexedDB as logo and cover, under a distinct `portrait` slot. Registration and demo storage are separate. The existing restart resets the registration draft. The prototype does not import any identity-provider data or send data to a server.
- The public template receives the introduction only when explicitly opened from an onboarding preview or by the corresponding `registration-preview` URL. This avoids attaching a merchant draft to the unrelated default resident example. The surrounding public page retains its pre-existing mockup content and is not a live published shop record. Access the preview in the same tab to reuse its local draft.

Changed assets: `revue/merchant-introduction.{js,css}`, `revue/merchant-media.js`, `revue/merchant-registration-progress.js`. Screens: `revue/com-ins-003.html`, `revue/com-ins-004.html`, `revue/hab-fiche-001.html`. COM-INS-001, 002 and 005 update shared asset versions. Test suite and evidence are tracked under `scripts/` and this directory.

## Recipe

| Cases | Chromium evidence |
| --- | --- |
| PERSO-01, 09, 11, 12, 16 | The empty or whitespace-only introduction is absent from the public layout. The existing onboarding regression reaches 100% with an empty introduction. Removing all fields removes the heading and container. |
| PERSO-02–08, 15 | All seven nonempty combinations are asserted in both COM-INS-004 and HAB-FICHE-001. |
| PERSO-10, 17 | Portrait removal and replacement are exercised. Logo and cover retain their independent entries. |
| PERSO-13–14 | Editing from the preview preserves values and portrait. Language switch, reload and saved navigation preserve text in its original language. |
| PERSO-18 | Private email is excluded from the new component. The default unrelated public fixture receives no draft details. |
| PERSO-19 | Existing browser registration suite includes routing, progress, both regular and demo visual handling, editing and reload. |

Both suites are run with Chromium. The new suite tests editor and public rendering in FR/NL/EN at widths 360, 375, 390, 414 and 430 px, plus 1280 px. Physical iOS/Android picker and keyboard testing remain pending. Automated uploads use an illustrated test portrait. Local tests do not establish GitHub Pages deployment or cross-device publication.

```sh
python -m http.server 3847 --bind 127.0.0.1
node scripts/test-merchant-introduction-browser.cjs http://127.0.0.1:3847/revue/ diagnostics/merchant-introduction
node scripts/test-registration-browser.cjs http://127.0.0.1:3847/revue/
```

French captures at 390 × 844 px: [empty editor](01-formulaire-vide.png), [filled editor](02-formulaire-complet.png), [registration preview](03-apercu-complet.png), [full public view](04-fiche-complete.png), [partial public view](05-fiche-partielle.png), [public view without introduction](06-fiche-sans-presentation.png).

Rollback: revert the delivery commit and publish the revert to the same mockup branch. The previous build ignores the optional stored values. No migration and no production deployment are involved.
