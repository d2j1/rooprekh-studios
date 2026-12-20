import type { Metadata } from 'next'

import { LOCALE_TAGS, LOCALES, SITE_URL, type Locale } from '@/i18n/config'

/** Canonical + hreflang alternates for a path that exists in every language (path without locale, e.g. "/shop"). */
export function alternates(locale: Locale, path = ''): Metadata['alternates'] {
  const languages: Record<string, string> = {}
  for (const l of LOCALES) languages[LOCALE_TAGS[l]] = `${SITE_URL}/${l}${path}`
  languages['x-default'] = `${SITE_URL}/en${path}`
  return { canonical: `${SITE_URL}/${locale}${path}`, languages }
}

export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') })
