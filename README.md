# stalwart-webui (BitsPath build)

A BitsPath-branded build of the [Stalwart](https://stalw.art) web administration
UI. This is a modified fork of
[stalwartlabs/webui](https://github.com/stalwartlabs/webui); see [NOTICE](./NOTICE)
for the licence election, the attribution and the list of modifications.

The upstream application is unchanged in behaviour. It is still the same
schema-driven SPA: after login it fetches a JSON schema from the server and
generates every form, list and layout from it. Only the branding surface was
touched.

## Why this fork exists

Stalwart serves its admin UI from a downloadable bundle described by an
`x:Application` JMAP object. Pointing that object's `resourceUrl` at a zip we
publish rebrands the admin UI with no patches to the mail server itself. This
repository produces those zips.

## Branding is configuration, not code

All branding lives in [`src/lib/branding.ts`](./src/lib/branding.ts) and is
driven by Vite environment variables, so one source tree produces every
variant. Defaults are BitsPath's.

| Variable | Default | Purpose |
|---|---|---|
| `VITE_BRAND_NAME` | `BitsPath Mail Admin` | Document title, accessible logo label, wizard copy, version tooltip |
| `VITE_BRAND_LOGO` | bundled `src/assets/brand/bitspath-mark.svg` | Square logo mark. A path resolves against the app base; absolute URLs work too |
| `VITE_BRAND_WORDMARK_PRIMARY` | first word of `VITE_BRAND_NAME`, lowercased | Left half of the wordmark |
| `VITE_BRAND_WORDMARK_SECONDARY` | remaining words, lowercased | Right half of the wordmark |
| `VITE_BRAND_ACCENT` | `oklch(0.48 0.07 195)` | The single accent colour, used only for the wordmark separator |
| `VITE_BRAND_OTP_ISSUER` | `VITE_BRAND_WORDMARK_PRIMARY` | Issuer shown in authenticator apps |
| `VITE_BRAND_OTP_IMAGE` | empty | Public image URL for TOTP enrolment; omitted when unset |
| `VITE_VENDOR_TRIAL_URL` | upstream vendor trial page | Where the enterprise-features dialog links |

Upstream's `VITE_API_BASE_URL`, `VITE_OAUTH_CLIENT_ID`, `VITE_ACCESS_TOKEN` and
`VITE_OAUTH_SCOPES` still work as documented upstream. The OAuth client id stays
`stalwart-webui` because the mail server registers that public PKCE client; it
is a protocol identifier, not branding.

## Build variants

Each variant is a Vite mode backed by an `.env.<mode>` file:

| Mode | File | Product name | Deployed at |
|---|---|---|---|
| `mail` | `.env.mail` | BitsPath Mail Admin | `https://mail.bitspath.com/admin/` |
| `sending` | `.env.sending` | BitsPath Sending Admin | `https://smtp-admin.bitspath.com/admin/` |

```
./build.sh              # builds .ignore/webui-mail.zip and .ignore/webui-sending.zip
./build.sh sending      # one variant only
```

Adding a third instance means adding an `.env.<name>` file and naming it in the
release workflow. No code change.

## Releasing

Pushing a `v*` tag runs `.github/workflows/build.yml`, which typechecks, lints,
tests, builds both variants and attaches `webui-mail.zip` and
`webui-sending.zip` to a GitHub release. Stalwart instances point at the stable
per-variant `latest` download URLs:

```
https://github.com/karitkarma/stalwart-webui/releases/latest/download/webui-mail.zip
https://github.com/karitkarma/stalwart-webui/releases/latest/download/webui-sending.zip
```

Rollout, rebase and rollback are documented in the BitsPath repo at
`docs/runbooks/stalwart-admin-branding.md`.

## Staying current with upstream

```
git fetch upstream
git rebase upstream/main        # or merge; keep the default branch, never a side branch
./build.sh && npm run typecheck && npx vitest run
```

The modification notices in changed file headers make conflicts obvious: they
sit directly under the upstream SPDX header, which upstream does not edit.

## Development

Prerequisites: Node.js 22 or later, and a reachable Stalwart instance for JMAP
calls.

```
npm install
npm run dev          # Vite dev server, config in .env.development
npm run typecheck
npm run lint
npm test
```

## Licence

AGPL-3.0-only. See [NOTICE](./NOTICE) for the full licence election and
attribution, and [LICENSES/](./LICENSES/) for licence texts.

Upstream copyright (C) 2020-2026 Stalwart Labs LLC. Modifications copyright
(C) 2026 KaritKarma Limited.
