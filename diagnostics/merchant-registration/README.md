# Merchant registration progress review

## Baseline and implementation

Baseline and rollback reference: [0719d2d](https://github.com/ccam22430/buuurt-maquettes/commit/0719d2d). The audit found five standalone HTML screens with language fragments, a step-one draft saved only on Continue, optional IndexedDB image uploads, autosaving presentation fields and a final confirmation link without a completion guard.

- Created `revue/merchant-registration-progress.js` and `revue/merchant-registration-progress.css`. One accessible navigation component mounts immediately after each existing header. Green segments correspond to completed and still-valid steps. The active step has its own marker. Four segments each contribute 25%. COM-INS-005 has no additional segment.
- Updated `revue/com-ins-001.html` through `revue/com-ins-005.html`. The existing forms share their checks with the navigation guard. The basic draft autosaves, and invalidated fields recompute progress while the other drafts remain available. A blocked direct arrival redirects to the first incomplete prerequisite. Valid edits preserve completion, with explicit final reconfirmation after a required field becomes invalid.
- Updated `revue/merchant-media.js` to serialize writes per image and await them when leaving the media step. The real draft and standalone previews have separate IndexedDB namespaces. Missing optional images are accepted.
- Updated `revue/index.html` to list the standalone `?demo=1` previews under the existing registration entry. Their percentage is illustrative and they cannot update the active flow's progress. The standard entry opens the session-backed registration. COM-INS-005 offers one back link and an explicit new-registration action.
- Added `scripts/test-registration-browser.cjs` and the evidence below.

## Functional recipe

| Cases | Chromium result |
| --- | --- |
| PROG-01–05 | 0 → 25 → 50 → 75 → 100 through the actual registration flow |
| PROG-06–08 | Revisited a completed step at 75%, preserved a valid edit, and reduced progress to 50% when a required value was removed or an email became invalid |
| PROG-09–10 | Passed media without images and presentation without optional email. Blocked direct access to later stages with missing prerequisites |
| PROG-11–13 | FR/EN switch kept the current step and data. Uploaded both images and verified restoration in preview and across navigation. Reload preserved progress |
| PROG-14–17 | Activated completed segments, edited from preview, verified the revised text, blocked direct COM-INS-005 and opened all standalone previews |
| PROG-18–19 | Exercised the original address form, optional media, seven-day schedule, contact fields, preview, return and confirmation. New registration reset the draft and progress |

## Mobile recipe and captures

Chromium tested all five screens in FR, NL and EN at 360, 375, 390, 414 and 430 px, plus 1280 px. The layout checks cover the component directly under the header, no horizontal overflow, a bar under 100 px, controls at least 44 px high, and one Back link per screen. The end-to-end flow used touch emulation at 390 × 844. The included French captures were visually inspected during recipe. No physical phone, assistive-technology session or production account was used.

[001](fr-390-001.png) · [002](fr-390-002.png) · [003](fr-390-003.png) · [004](fr-390-004.png) · [005](fr-390-005.png)

Optional reproduction with an available Playwright installation and Chromium binary:

```sh
python -m http.server 3837 --bind 127.0.0.1
node scripts/test-registration-browser.cjs http://127.0.0.1:3837/revue/
```

State and draft identity are scoped to the current tab session. Reloads and same-tab navigation preserve state. Reopening a closed tab is browser-dependent, and there is no durable or cross-device recovery. The blobs stay in IndexedDB but their draft identity is tied to session storage. The demo does not create a real merchant account or enforce authorization server-side. Deployment must be checked separately on GitHub Pages.

## Rollback

Revert the registration feature commit in the maquettes repository and let GitHub Pages redeploy. This restores the five audited screens, navigation and storage handling while preserving unrelated later history. Existing draft and presentation keys stay compatible with the original screens.
