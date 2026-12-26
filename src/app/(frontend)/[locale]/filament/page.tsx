import type { Metadata } from 'next'
import Link from 'next/link'

import { FilamentCard } from '@/components/FilamentCard'
import { type Locale } from '@/i18n/config'
import { getDict } from '@/i18n/dictionaries'
import { getFilaments } from '@/lib/data'
import { MATERIALS } from '@/lib/filament'
import { alternates } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params
  const t = getDict(locale)
  return { title: `${t.navFilament}: ${t.filA}${t.filEm}`, description: t.filP, alternates: alternates(locale, '/filament') }
}

export default async function FilamentShop({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>
  searchParams: Promise<{ m?: string }>
}) {
  const { locale } = await params
  const { m } = await searchParams
  const t = getDict(locale)
  const all = await getFilaments(locale)
  // Only offer filters for materials that are actually listed.
  const present = MATERIALS.filter((x) => all.some((f) => f.material === x.value))
  const valid = present.some((x) => x.value === m) ? m : undefined
  const spools = valid ? all.filter((f) => f.material === valid) : all

  return (
    <section className="wrap section stack-40">
      <div className="stack-12 max-640">
        <span className="eyebrow">{t.filEyebrow}</span>
        <h1 className="h1-page">
          {t.filA}
          <em>{t.filEm}</em>
        </h1>
        <p className="muted body-lg">{t.filP}</p>
      </div>
      {present.length > 1 && (
        <nav className="filters" aria-label={t.material}>
          <Link href={`/${locale}/filament`} className={!valid ? 'on' : ''}>
            {t.filAll}
          </Link>
          {present.map((x) => (
            <Link key={x.value} href={`/${locale}/filament?m=${x.value}`} className={valid === x.value ? 'on' : ''}>
              {x.label}
            </Link>
          ))}
        </nav>
      )}
      {spools.length ? (
        <div className="shop-grid">
          {spools.map((f) => (
            <FilamentCard key={f.id} f={f} t={t} locale={locale} />
          ))}
        </div>
      ) : (
        <p className="muted">{t.filEmpty}</p>
      )}
    </section>
  )
}
