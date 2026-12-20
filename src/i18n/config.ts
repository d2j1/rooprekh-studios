export const LOCALES = ['en', 'hi', 'mr'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'en'

export const LOCALE_LABELS: Record<Locale, string> = { en: 'English', hi: 'हिंदी', mr: 'मराठी' }
/** BCP-47 tags for hreflang / og:locale */
export const LOCALE_TAGS: Record<Locale, string> = { en: 'en-IN', hi: 'hi-IN', mr: 'mr-IN' }

export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v)

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
