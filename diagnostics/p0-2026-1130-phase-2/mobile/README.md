# Private smartphone recipe on a BUUURT workstation

This procedure reuses the repository's internal Node server and keeps it on loopback. Caddy terminates HTTPS on a private Wi-Fi interface and requires both the approved phone's source IP and a dedicated password. No cloud portal, public DNS, external tunnel, router forwarding, hosted service or fee is required. It is a local recipe only. Run it on an authorized BUUURT workstation on the same trusted LAN as the phone. Never use a public or guest network. The Cloud instance has no HTTP preview and is not on that LAN.

## Prepare the workstation

1. Use the existing `ccam22430/buuurt-maquettes` checkout. Use a clean test checkout at `fc06033` or the reviewed successor on `p0/2026-1130-smart-registration`. The recipe entry and data remain the same. Obtain the Caddyfile in this directory from the same branch even if the application checkout is pinned to the earlier commit.
2. Use Node.js 24 and Caddy 2.10.2 or a compatible newer version. Use the workstation’s approved installer or [official Caddy releases](https://github.com/caddyserver/caddy/releases). Check the distribution checksum. The commands below use a POSIX shell. Keep Node bound to `127.0.0.1`.
3. Find the workstation's and phone's current private IPv4 addresses in their Wi-Fi details. Use addresses in the trusted local network. Limit the workstation firewall to inbound TCP 8443 from the exact phone IP. Leave router port forwarding disabled. If the phone's address changes, stop Caddy and update the approved IP before restarting.

From the application checkout, in terminal one:

```sh
BUUURT_INTERNAL_OSM=1 NODE_USE_ENV_PROXY=1 node scripts/merchant-discovery-internal.cjs
```

From the checkout supplying this Caddyfile, in terminal two, replace both example addresses with the actual private addresses:

```sh
export BUUURT_MOBILE_IP=192.168.1.10
export BUUURT_MOBILE_CLIENT=192.168.1.25
export BUUURT_MOBILE_PASSWORD_HASH="$(caddy hash-password)"
export XDG_DATA_HOME="$(mktemp -d)"
export XDG_CONFIG_HOME="$XDG_DATA_HOME/config"
chmod 700 "$XDG_DATA_HOME"
printf 'Temporary Caddy data: %s\n' "$XDG_DATA_HOME"
caddy validate --config diagnostics/p0-2026-1130-phase-2/mobile/Caddyfile
caddy run --config diagnostics/p0-2026-1130-phase-2/mobile/Caddyfile
```

At the password prompt enter a strong, unique, temporary password. Keep the plaintext outside the shell command, repository and shared documentation. Caddy restricts the site to the chosen IP/interface and phone, rewrites the upstream Host only after authentication, checks the HTTPS Origin for the search endpoint, and strips the authentication header before it reaches Node.

## Test and shut down

- From the workstation transfer only the public certificate at `$XDG_DATA_HOME/caddy/pki/authorities/local/root.crt` to the phone by a trusted local transfer. Never copy the private key. Verify the certificate comes from this test session and remove it afterwards. For iOS manually enable SSL trust for the installed root. For Android follow the device's CA certificate installation procedure. If device policy prohibits installing a local CA, stop. [Apple instructions](https://support.apple.com/en-ie/102390) · [Android instructions for Pixel](https://support.google.com/pixelphone/answer/2844832)
- Open `https://<workstation-private-IP>:8443/` on the approved phone. Verify TLS succeeds and the browser challenges for credentials. Sign in as `recette` with the temporary password. Verify an unauthorized device receives 403. Check COM-INS-003 through the normal recipe flow. The screen and saved draft are for internal testing.
- If Overpass gives 502/503, record provider unavailability. Manual flow can still be assessed without claiming a real-data pass. Use no real email or account. Commit no payloads. After testing, stop Caddy and Node with Ctrl+C, remove the temporary CA from the phone, remove the firewall rule, and clear the browser's local draft. The temporary CA storage includes a private key and must stay on the workstation until securely removed according to its policy.

## Evidence from Cloud

Caddy 2.10.2 passed validation and a loopback integration test with normal TLS chain verification, authentication, an allowed client, a rejected client, origin checks, and the existing Node server. This Cloud test does not establish LAN connectivity or trust-store setup on the CIO's actual phone. For a physical Android device, a shorter USB-only alternative is described in the [Android adb reverse instructions](https://developer.android.com/develop/ui/views/layout/webapps/access-local-server). It still requires a local Node instance and an authorized USB pairing. It is an optional UI test path if HTTPS is not required.
