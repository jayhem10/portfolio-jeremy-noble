import { NextResponse, type NextRequest } from 'next/server'

import { defaultLocale, locales } from '@/i18n/config'

const prefixed = locales.filter((locale) => locale !== defaultLocale)

/**
 * French is served at `/` (rewritten to the internal `/fr` route) and other
 * locales under their prefix. `/fr/...` redirects to the unprefixed URL.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (prefixed.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))) {
    return NextResponse.next()
  }

  if (pathname === `/${defaultLocale}` || pathname.startsWith(`/${defaultLocale}/`)) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(defaultLocale.length + 1) || '/'
    return NextResponse.redirect(url, 308)
  }

  const url = request.nextUrl.clone()
  url.pathname = `/${defaultLocale}${pathname === '/' ? '' : pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: ['/((?!_next/|media/|.*\\.[a-z0-9]+$).*)'],
}
