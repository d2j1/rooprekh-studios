import type { Metadata } from 'next'
import Link from 'next/link'

import { ProductCard } from '@/components/ProductCard'
import { type Locale } from '@/i18n/config'
import { getDict } from '@/i18n/dictionaries'
import { CATEGORIES } from '@/lib/categories'
import { getProducts } from '@/lib/data'
import { alternates } from '@/lib/seo'

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params
  const t = getDict(locale)
  return { title: `${t.shopEyebrow}: ${t.shopA}${t.shopEm}`, description: t.shopP, alternates: alternates(locale, '/shop') }
}

export default async function Shop({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>
  searchParams: Promise<{ c?: string }>
}) {
  const { locale } = await params
  const { c } = await searchParams
  const t = getDict(locale)
  const valid = CATEGORIES.some((x) => x.value === c) ? c : undefined
  const products = await getProducts(locale, { category: valid })
  const labels = t.filters // index 0 = All, then same order as CATEGORIES

  return (
    <section className="wrap section stack-40">
      <div className="stack-12 max-640">
        <span className="eyebrow">{t.shopEyebrow}</span>
        <h1 className="h1-page">
          {t.shopA}
          <em>{t.shopEm}</em>
        </h1>
        <p className="muted body-lg">{t.shopP}</p>
      </div>
      <nav className="filters" aria-label="Categories">
        <Link href={`/${locale}/shop`} className={!valid ? 'on' : ''}>
          {labels[0]}
        </Link>
        {CATEGORIES.map((cat, i) => (
          <Link key={cat.value} href={`/${locale}/shop?c=${cat.value}`} className={valid === cat.value ? 'on' : ''}>
            {labels[i + 1]}
          </Link>
        ))}
      </nav>
      <div className="shop-grid">
        {products.map((p, i) => (
          <ProductCard key={p.id} p={p} t={t} locale={locale} i={i} />
        ))}
      </div>
    </section>
  )
}
