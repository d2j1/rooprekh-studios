import { NextResponse, type NextRequest } from 'next/server'

import { DEFAULT_LOCALE, LOCALES, isLocale } from './i18n/config'

/** Sends "/" and any path without a language prefix to /en, /hi or /mr. */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  const first = pathname.split('/')[1]
  if (isLocale(first)) return

  const cookie = req.cookies.get('NEXT_LOCALE')?.value
  let locale = cookie && isLocale(cookie) ? cookie : undefined
  if (!locale) {
    const accept = (req.headers.get('accept-language') || '').toLowerCase()
    locale = LOCALES.find((l) => l !== 'en' && accept.startsWith(l)) ?? DEFAULT_LOCALE
  }
  const url = req.nextUrl.clone()
  url.pathname = `/${locale}${pathname === '/' ? '' : pathname}`
  return NextResponse.redirect(url)
}

export const config = {
  // Skip admin, API, Next internals and files with an extension (sitemap.xml, robots.txt, images…)
  matcher: ['/((?!admin|api|_next|.*\\..*).*)'],
}
