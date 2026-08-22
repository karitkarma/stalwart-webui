/*
 * SPDX-FileCopyrightText: 2020 Stalwart Labs LLC <hello@stalw.art>
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-SEL
 *
 * Modifications: Copyright (C) 2026 KaritKarma Limited, licensed under
 * AGPL-3.0-only. The bundled Stalwart wordmark was replaced with an
 * env-driven brand mark plus wordmark (see src/lib/branding.ts). A logo
 * served by the deployment at GET /logo still wins, but now replaces only
 * the mark so the product name stays legible.
 */

import { useEffect, useSyncExternalStore } from 'react';
import { useTranslation } from 'react-i18next';
import { getLogoState, loadLogoOnce, subscribeToLogo } from '@/lib/logoCache';
import {
  BRAND_ACCENT,
  BRAND_LOGO,
  BRAND_NAME,
  BRAND_WORDMARK_PRIMARY,
  BRAND_WORDMARK_SECONDARY,
} from '@/lib/branding';

function Wordmark({ markUrl }: { markUrl: string }) {
  const { t } = useTranslation();
  return (
    <span className="inline-flex items-center gap-2" aria-label={t('logo.alt', '{{brand}} logo', { brand: BRAND_NAME })}>
      <img src={markUrl} alt="" aria-hidden="true" className="h-7 w-7 shrink-0 rounded-md object-contain" />
      <span className="inline-flex items-baseline gap-[0.4ch] text-[17px] font-medium tracking-tight">
        <span>{BRAND_WORDMARK_PRIMARY}</span>
        {BRAND_WORDMARK_SECONDARY && (
          <>
            <span aria-hidden="true" style={{ color: BRAND_ACCENT }}>
              ·
            </span>
            <span className="text-muted-foreground">{BRAND_WORDMARK_SECONDARY}</span>
          </>
        )}
      </span>
    </span>
  );
}

export function DefaultLogo() {
  return <Wordmark markUrl={BRAND_LOGO} />;
}

export default function Logo() {
  const logo = useSyncExternalStore(subscribeToLogo, getLogoState, getLogoState);

  useEffect(() => {
    loadLogoOnce();
  }, []);

  if (logo.status === 'loading') {
    return <span className="block h-7 w-[140px]" aria-hidden="true" />;
  }

  return <Wordmark markUrl={logo.status === 'custom' ? logo.url : BRAND_LOGO} />;
}
