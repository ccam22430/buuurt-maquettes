# Grouped opening hours — GOV-2026-001

Baseline `224deb0`. Technical responsibility remains with Armanoïde. Scope is the isolated merchant registration review.

COM-INS-003 applies a batch of opening slots or a closure to any selected days. A batch starts with 09:00–18:00, and the selectors offer 15-minute increments. A day is configured only after saving. The selection resets after saving and every saved day can be reopened independently. Existing non-quarter minute values are retained when editing a legacy record. Weekly, fortnightly and monthly recurrence data remain in the existing daily record format. In a fortnightly batch, the first date must correspond to one selected weekday and anchors the other selected days.

The shared schedule helper validates equal times, overlaps and overnight slots. An end earlier than the start falls on the next day. Conflicts are also checked across adjacent weekdays, including Sunday to Monday. The helper formats the same chronological daily records in COM-INS-003, COM-INS-004 and the explicit resident profile preview. Unspecified days remain distinct from closed days. No change was made to exceptional holiday handling or the publication engine.

| Scenario | Chromium evidence |
| --- | --- |
| 1, 3, 4 | Sunday closure saved first, then weekday defaults and separate Saturday hours. |
| 2, 5, 6 | Nonconsecutive Mon/Wed/Fri edited as one batch with a lunch break. Added and removed a third slot. |
| 7–8 | Modified saved Saturday. Duplicate and overlapping slots and conflicts across midnight are rejected. |
| 9–10 | Revisited the editor from the preview. All three schedules use Monday–Sunday order. |
| 11 | Saturday 22:00–02:00 is accepted and displays “next day”. A conflicting Sunday schedule is rejected. |
| 12 | FR/NL/EN at 360, 390, 430, 768 and 1280 pixels. The seven day buttons remain on one line with at least 44 px height. |

[Day selection](01-selection.png) · [Split opening hours](02-plages-fractionnees.png) · [Chronological summary](03-recapitulatif.png) · [Chromium log](chromium.log)

Run `node scripts/test-grouped-hours-browser.cjs http://127.0.0.1:3861/revue/` against the static checkout. The browser tests use emulated touch. Native iPhone/WebKit and public GitHub Pages remain subject to the Cloud network and device constraints. Rollback consists of reverting the isolated recipe publication and the corresponding source review commit. No migration or production release is required.
