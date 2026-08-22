/*
 * SPDX-FileCopyrightText: 2020 Stalwart Labs LLC <hello@stalw.art>
 *
 * SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-SEL
 *
 * Modifications: Copyright (C) 2026 KaritKarma Limited, licensed under
 * AGPL-3.0-only. The app name is now build-time configurable
 * (see src/lib/branding.ts) instead of the hardcoded "Stalwart WebUI".
 */

import { useEffect } from 'react';

import { BRAND_NAME } from '@/lib/branding';

const APP_NAME = BRAND_NAME;

export function useDocumentTitle(title?: string | null) {
  useEffect(() => {
    document.title = title ? `${title} · ${APP_NAME}` : APP_NAME;
    return () => {
      document.title = APP_NAME;
    };
  }, [title]);
}
