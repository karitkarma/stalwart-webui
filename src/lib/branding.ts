/*
 * SPDX-FileCopyrightText: 2026 KaritKarma Limited <hello@karitkarma.com>
 *
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Build-time branding for this fork. Nothing here is hardcoded to a single
 * deployment: every value is a Vite env var, so one source tree produces the
 * BitsPath Mail Admin bundle, the BitsPath Sending Admin bundle, or any other
 * operator's bundle without a code change. Defaults keep a plain `npm run
 * build` working.
 */

import defaultMarkUrl from '@/assets/brand/bitspath-mark.svg';

function envOr(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

/** Full product name. Used for the document title and accessible logo label. */
export const BRAND_NAME = envOr(import.meta.env.VITE_BRAND_NAME, 'BitsPath Mail Admin');

/**
 * Logo mark shown in the top bar, on the login card and in the bootstrap
 * wizard. A square, self-contained asset (it carries its own ground) so it
 * renders identically in the light and dark themes. Override with a path that
 * resolves against the app base, or an absolute URL.
 */
export const BRAND_LOGO = envOr(import.meta.env.VITE_BRAND_LOGO, defaultMarkUrl);

/**
 * Wordmark halves rendered either side of the brand separator. Derived from
 * BRAND_NAME when not set explicitly: "BitsPath Mail Admin" becomes
 * "bitspath" + "mail admin", matching the BitsPath mail design language.
 */
const [derivedPrimary, ...derivedRest] = BRAND_NAME.split(/\s+/);

export const BRAND_WORDMARK_PRIMARY = envOr(
  import.meta.env.VITE_BRAND_WORDMARK_PRIMARY,
  derivedPrimary.toLowerCase(),
);

export const BRAND_WORDMARK_SECONDARY = envOr(
  import.meta.env.VITE_BRAND_WORDMARK_SECONDARY,
  derivedRest.join(' ').toLowerCase(),
);

/** Single accent colour, used only for the wordmark separator. */
export const BRAND_ACCENT = envOr(import.meta.env.VITE_BRAND_ACCENT, 'oklch(0.48 0.07 195)');

/** Issuer label written into TOTP enrolment URIs and shown in authenticator apps. */
export const BRAND_OTP_ISSUER = envOr(import.meta.env.VITE_BRAND_OTP_ISSUER, BRAND_WORDMARK_PRIMARY);

/**
 * Publicly reachable image for TOTP enrolment URIs. Empty by default: an
 * unreachable URL is worse than no icon, so the `image=` parameter is omitted
 * unless an operator sets one.
 */
export const BRAND_OTP_IMAGE = envOr(import.meta.env.VITE_BRAND_OTP_IMAGE, '');

/**
 * Where the "unlock enterprise features" dialog sends the operator. Defaults
 * to the upstream vendor's trial page because that is where the licence key
 * that unlocks those features on this engine actually comes from; point it at
 * an internal request form if your staff should not buy directly.
 */
export const VENDOR_TRIAL_URL = envOr(
  import.meta.env.VITE_VENDOR_TRIAL_URL,
  'https://license.stalw.art/trial',
);
