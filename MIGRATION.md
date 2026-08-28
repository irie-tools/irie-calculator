# Irie Calculator Hostinger migration

Recorded August 28, 2026. This handoff covers the static DigitalOcean origin
for `calculator.iriecommerce.com`. The separate Vercel deployment is outside
this cutover.

## Status

Hostinger serves `calculator.iriecommerce.com` in production. The Hostinger
origin passed source, route, browser, backup, restore, and public checks. The
DigitalOcean service is inactive, disabled, and rollback-only.

| Item | Value |
| --- | --- |
| Canonical repository | `irie-tools/irie-calculator` |
| GitHub main | `77e53d510295f3793a35a187b43baaad619fdc27` |
| Migration branch | `codex/hostinger-static-wave4-20260828` |
| DigitalOcean service | `irie-calculator.service`, `127.0.0.1:4180` |
| DigitalOcean root | `/opt/irie/apps/irie-calculator` |
| Hostinger service | `irie-calculator.service`, `127.0.0.1:4180` |
| Hostinger release | `/opt/irie/apps/irie-calculator/releases/hostinger-stage-20260828T180244Z` |
| Hostinger current link | `/opt/irie/apps/irie-calculator/current` |
| Hostinger backup timer | `irie-calculator-backup.timer`, enabled and active |

The live DigitalOcean homepage, JavaScript, and stylesheet map to repository
commit `d1037048ed6b5b15978944614fe420177c09fdb3`, the initial calculator release.
Later GitHub commits changed the calculator design and are not part of the live
DigitalOcean surface. The deployed directory also contains the clean-route
`serve.py`, README changes, and ignored design screenshots from the local
workspace. Hostinger received the exact deployed directory instead of GitHub
main.

The runtime has no package manifest, database, mutable uploads, service
environment file, secret file, external API, or server-side persistence.
JavaScript syntax, all HTML main-element checks, and Python compilation passed.

## Snapshot and restore proof

DigitalOcean snapshot:

```text
/opt/irie/backups/irie-calculator/migration/hostinger-stage-20260828T180244Z
```

Hostinger rollback copy:

```text
/opt/irie/migration-rollbacks/irie-calculator/hostinger-stage-20260828T180244Z
```

- Source archive SHA-256: `5f2b3031df990b393ac6ee750e8feb9e50c044f5f06205c7729f02457895d2f8`
- Source manifest: 42 files, SHA-256 `76617fb20cb5f29a555a3a7f0274fc1272db16535c6285e373aae9e1a8fd461a`
- First Hostinger backup: `/opt/irie/backups/irie-calculator/daily/20260828T180534Z`
- First backup archive SHA-256: `c3ee6f5a415894c20997a92aae8a5a476a8b3186f1e3010e6b66505e3650850e`
- Restore drill: `/opt/irie/migration-rollbacks/irie-calculator/restore-drill-20260828T180600Z`

The Hostinger manifest matches DigitalOcean. The restore drill reproduced all
42 files and their hashes.

## Runtime proof

DigitalOcean and Hostinger returned identical bodies:

| Path | Status | SHA-256 |
| --- | ---: | --- |
| `/` | 200 | `4c05a8f97b0eb22b7244d14fa270006247a29f50644fa625b13750882dbb7bfc` |
| `/lease-vs-finance` | 200 | `6426802757f5e6a2698b47b4dea9857fcf5947968aefbc509ed928a3fe36a06e` |
| `/app.js` | 200 | `024b055f7d97240c038af441e43602453b9e52bc56aaa0b169771ea514a4952d` |

The final public and Hostinger homepage body SHA-256 is
`4c05a8f97b0eb22b7244d14fa270006247a29f50644fa625b13750882dbb7bfc`.
The public and origin homepage visible-text SHA-256 is
`4423366ef908161297d498a1ba0c59820a540bb77c2bfa643401293d4610e3a7`.
A browser rendered the same title, `Lease vs Finance` heading, 12 links, and
calculator defaults from the public site and Hostinger. The Hostinger service
has zero restarts.

## Production routing and cutover evidence

- Cloudflare account: `a5a356e9df34c3f29bfb7f4de25ab3de`
- Zone: `iriecommerce.com`, ID `50cfb66d2460a0c580a6ccbb04103667`
- DNS record: `56ab2de2da859a62212cf00ddc27e61e`
- DigitalOcean tunnel: `cac7e807-97ae-4654-8d1b-f02e6a36c428`, snapshot version 92
- Hostinger tunnel: `3eee3270-f3d9-490d-9583-b8cc7f1b790d`, advanced from version 36 to 37 for this cutover

The Hostinger tunnel contains this rule before its catch-all:

```yaml
- hostname: calculator.iriecommerce.com
  service: http://localhost:4180
```

Record `56ab2de2da859a62212cf00ddc27e61e` now points to the proxied Hostinger
CNAME `3eee3270-f3d9-490d-9583-b8cc7f1b790d.cfargotunnel.com`, TTL auto.
Cloudflare evidence is retained at:

```text
/opt/irie/backups/cloudflare/calculator-cutover-20260828T181625Z
```

The controller received ten consecutive `200` responses for the homepage and
clean route before stopping DigitalOcean, then five consecutive homepage
responses after the stop. The controller stopped and disabled DigitalOcean
with:

```bash
ssh irie-ops-ts 'sudo systemctl disable --now irie-calculator.service'
```

Rollback:

```bash
ssh irie-ops-ts 'sudo systemctl enable --now irie-calculator.service'
```

Restore record `56ab2de2da859a62212cf00ddc27e61e` to
`cac7e807-97ae-4654-8d1b-f02e6a36c428.cfargotunnel.com` and repeat the public
checks.

## Untouched work

The canonical local checkout `/Users/irieagent/Documents/Calulators` remains
on `38131c221be8af6eab1033193049e0904d165041`, one commit behind GitHub main.
The migration did not alter these local changes:

- modified `README.md`, 15 insertions and one deletion, documenting the VPS
  lane and `serve.py` usage;
- untracked `serve.py`, SHA-256
  `40a40216a850b2455817e4c28db46f52e595a2bec122914e156c9ce199f19c16`;
- ignored `.vercel` metadata and design screenshots.

The isolated migration checkout is
`/Users/irieagent/Documents/New project/wave4-irie-calculator-20260828`.
DigitalOcean retains its application and service definition for rollback but
does not serve production traffic.
