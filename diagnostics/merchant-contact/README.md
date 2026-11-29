# Merchant contact verification review

Baseline: `f07b1cb0adc4f56221fd5c5db7551fca7e5bf785`. The commit containing this report is the delivery commit. Review links use that commit as the cache-busting version parameter.

## Scope

- COM-AUTH-003 starts the simulated account and confirmation flow. COM-INS-001 to 005 show verification state without blocking registration. COM-INS-003 validates the telephone and optional public email. COM-INS-004 only exposes the public email when verified. COM-PUB-002 gates both simulated publication actions.
- `merchant-contact.js` validates format. `merchant-phone-field.js` and `merchant-contact.css` provide the country picker and field styles. `merchant-registration-progress.js` shares the same validity check across registration pages. `merchant-auth-review.js`, `merchant-email-review.js` and `merchant-email-panel.js` handle the simulated account, verification state and UI. `scripts/test-merchant-contact-browser.cjs` is the browser acceptance suite.
- [libphonenumber-js 1.13.17](https://www.npmjs.com/package/libphonenumber-js/v/1.13.17) provides complete validation metadata through its local max bundle. [Library MIT license](../../revue/vendor/libphonenumber-LICENSE) and [upstream metadata Apache 2.0 license](../../revue/vendor/libphonenumber-metadata-LICENSE). No lookup or charge per validation.

## Acceptance coverage

| Cases | Verification |
| --- | --- |
| TEL-01–05 | Five Dutch reference inputs normalize to the expected E.164 values. |
| TEL-06–11 | International parsing, France search and selection, short and long inputs, invalid letters, and dial-code detection. International replacement was automated through the input value rather than the native clipboard. |
| TEL-12–15 | E.164 session persistence, language switching, navigation and refusal to advance with an invalid number. |
| TEL-16 | Validation runs locally using the vendored library. There is no SMS or voice integration. |
| MAIL-01–04 | Valid, invalid and missing format checks. Registration with e-mail and password starts in pending state. |
| MAIL-05–06 | Apple relay address with simulated provider proof is verified. Facebook without proof requires confirmation. Google uses the same simulation branch. |
| MAIL-07–11 | Pending account proceeds through registration. Confirmation permits publication. Expiry, resend, replaced and reused tokens, throttling and changed address are tested through the model. |
| MAIL-12–14 | A verified matching private address can be reused. A different public address is hidden until confirmed. An omitted public address does not gate registration. |
| MAIL-15–18 | Both publication actions are blocked while pending and available after confirmation. The private account address is absent from the public preview by default. |
| MAIL-19–20 | Language navigation uses the same session state. Mail previews and token use run locally in the static site. |

The browser suite uses Chromium mobile emulation at 360, 375, 390, 414 and 430 px, in FR, NL and EN. It checks the country picker, layout overflow, progress bar and single Back control. Native keyboards, hardware clipboard and physical iPhone/Android behavior require device testing. The separate registration browser suite covers the existing navigation and progression.

Run from the repository root, with Playwright available:

```sh
python -m http.server 3839 --bind 127.0.0.1
node scripts/test-merchant-contact-browser.cjs http://127.0.0.1:3839/revue/
node scripts/test-registration-browser.cjs http://127.0.0.1:3839/revue/
```

French mobile screenshots: [pending account](01-pending-fr.png), [telephone error](02-phone-error-fr.png), [publication blocked](03-publication-blocked-fr.png), [transactional email preview](04-confirmation-email-fr.png).

## Decisions and production integration

- The existing mandatory administrative contact in COM-INS-003 remains separate from the private account address. It is format-checked and remains private. The optional public address can independently reuse a verified private account address.
- All verification, mail and external-provider claims are simulated in session storage. Reloads retain state in the same browser tab. The demo has no shared accounts, trusted provider assertions, external inbox, cross-device delivery, real publication, payment or phone ownership verification. The purchase flow in the separate recipe repository is outside this commit.
- The simulation expires links after 24 hours, invalidates replaced and used links, and applies a 30-second cooldown and a limit of five resends per hour per session. Production must enforce token expiration, single use, and rate limits server-side. Use a server-controlled account and public-address record, verified OAuth claims, opaque hashed tokens, transactional delivery, a recovery flow, and checks on every publication endpoint. Apply public-profile filtering at the server. Revalidate E.164 server-side and plan periodic metadata updates. Confirm deliverability, localized mail and Safari/Android native interaction on real devices before release.
- Rollback: revert the delivery commit in Git, push the revert to the mockup branch that GitHub Pages serves, then check the rebuilt version. Existing session state can be cleared through normal tab closure.
