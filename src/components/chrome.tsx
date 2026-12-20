'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { LOCALE_LABELS, LOCALES, type Locale } from '@/i18n/config'

/** Switches language while staying on the same page: /hi/shop/x → /mr/shop/x */
export function LangSwitcher({ locale }: { locale: Locale }) {
  const path = usePathname() || `/${locale}`
  const rest = path.replace(/^\/(en|hi|mr)(?=\/|$)/, '')
  return (
    <div role="group" aria-label="Language" className="lang">
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={`/${l}${rest}`}
          hrefLang={l}
          lang={l}
          aria-current={l === locale ? 'true' : undefined}
          className={l === locale ? 'on' : ''}
          onClick={() => {
            document.cookie = `NEXT_LOCALE=${l};path=/;max-age=31536000;samesite=lax`
          }}
        >
          {LOCALE_LABELS[l]}
        </Link>
      ))}
    </div>
  )
}

/** Gallery with category filter buttons. Items are server-rendered; filtering only hides. */
export function GalleryFilter({
  filters,
  showing,
  items,
}: {
  filters: string[]
  showing: string
  items: { category: string; node: React.ReactNode; key: string | number }[]
}) {
  const values = ['all', 'deities', 'portraits', 'keepsakes', 'corporate']
  const [f, setF] = useState(0)
  return (
    <>
      <div className="filters">
        {filters.map((n, i) => (
          <button key={n} type="button" aria-pressed={f === i} className={f === i ? 'on' : ''} onClick={() => setF(i)}>
            {n}
          </button>
        ))}
      </div>
      <div className="gallery">
        {items.map((it) => (
          <div key={it.key} hidden={f !== 0 && it.category !== values[f]}>
            {it.node}
          </div>
        ))}
      </div>
      <p className="muted small">
        {showing}: {filters[f]}
      </p>
    </>
  )
}
