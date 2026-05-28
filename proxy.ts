/**
 * proxy.ts — Next.js 16 Proxy (pengganti middleware.ts)
 *
 * Di Next.js 16, "middleware" diganti nama jadi "proxy".
 * File ini menangani:
 * - i18n routing via next-intl (redirect /  → /id, dll)
 * - Admin route tidak kena i18n redirect
 */

import createMiddleware from 'next-intl/middleware';
import type { NextRequest } from 'next/server';
import { routing } from './i18n/routing';

const handleI18nRouting = createMiddleware(routing);

export function proxy(request: NextRequest) {
  return handleI18nRouting(request);
}

export const config = {
  // Semua routes kecuali: api, _next, static files, admin
  matcher: ['/((?!api|_next|_vercel|admin|.*\\..*).*)'],
};
