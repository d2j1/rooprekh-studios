import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Art } from '@/components/Art'
import { AddToCart } from '@/components/cart'
import { FilamentCard, SpoolImage, filamentCartItem } from '@/components/FilamentCard'
import { SITE_URL, type Locale } from '@/i18n/config'
import { getDict } from '@/i18n/dictionaries'
import { firstImage, formatINR, getFilament, getFilaments, getSettings, img } from '@/lib/data'
import { formatWeight, materialLabel } from '@/lib/filament'
import { alternates, jsonLd } from '@/lib/seo'

export const revalidate = 300

type Params = Promise<{ locale: Locale; slug: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params
  const f = await getFilament(locale, slug)
  if (!f) return {}
  const pic = firstImage(f, 'large')
  const description = f.seo?.description || f.summary || [materialLabel(f.material), f.colorName, `${f.diameter} mm`, formatWeight(f.weight)].join(' · ')
  return {
    title: f.seo?.title || f.title,
    description,
    alternates: alternates(locale, `/filament/${f.slug}`),
    openGraph: { type: 'website', title: f.title, description, images: pic ? [{ url: pic.url, width: pic.width, height: pic.height, alt: pic.alt }] : undefined },
  }
}

export default async function FilamentPage({ params }: { params: Params }) {
  const { locale, slug } = await params
  const [f, s] = await Promise.all([getFilament(locale, slug), getSettings(locale)])
  if (!f) notFound()
  const t = getDict(locale)
  const extra = (f.images || []).slice(1).map((m) => img(m, 'large')).filter(Boolean)
  const related = (await getFilaments(locale, { material: f.material })).filter((x) => x.id !== f.id).slice(0, 3)
  const url = `${SITE_URL}/${locale}/filament/${f.slug}`

  const specs: [string, string | null | undefined][] = [
    [t.material, materialLabel(f.material)],
    [t.colour, f.colorName],
    [t.diameter, `${f.diameter} mm`],
    [t.weight, formatWeight(f.weight)],
    [t.nozzleTemp, f.nozzleTemp],
    [t.bedTemp, f.bedTemp],
    [t.brand, f.brand],
  ]

  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: f.title,
      description: f.summary || undefined,
      sku: `filament-${f.id}`,
      color: f.colorName,
      material: materialLabel(f.material),
      weight: { '@type': 'QuantitativeValue', value: f.weight, unitCode: 'GRM' },
      brand: { '@type': 'Brand', name: f.brand || s.studioName },
      category: '3D printer filament',
      offers: {
        '@type': 'Offer',
        url,
        priceCurrency: 'INR',
        price: f.price,
        availability: f.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: { '@type': 'Organization', name: s.studioName },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE_URL}/${locale}` },
        { '@type': 'ListItem', position: 2, name: t.navFilament, item: `${SITE_URL}/${locale}/filament` },
        { '@type': 'ListItem', position: 3, name: f.title, item: url },
      ],
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <section className="wrap section product">
        <div className="product-media">
          <SpoolImage f={f} priority sizes="(max-width: 700px) 100vw, 55vw" />
          {extra.map((pic) => pic && <Art key={pic.url} pic={pic} label={f.title} sizes="(max-width: 700px) 100vw, 55vw" style={{ aspectRatio: '1 / 1', borderRadius: 6 }} />)}
        </div>
        <div className="product-info stack-20">
          <nav aria-label="Breadcrumb" className="small">
            <Link href={`/${locale}/filament`}>{t.backToFilament}</Link>
          </nav>
          <h1 className="h1-page">{f.title}</h1>
          <span className="price price-lg">
            {formatINR(f.price)}
            {f.compareAtPrice ? <s className="muted"> {formatINR(f.compareAtPrice)}</s> : null}
          </span>
          {f.summary && <p className="body-lg muted">{f.summary}</p>}
          <dl className="specs">
            {specs
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k} style={{ display: 'contents' }}>
                  <dt>{k}</dt>
                  <dd>
                    {k === t.colour && f.colorHex && <span className="swatch" style={{ background: f.colorHex }} aria-hidden="true" />}
                    {v}
                  </dd>
                </div>
              ))}
          </dl>
          <span className="small muted">{f.inStock ? t.ready : t.soldOut}</span>
          <AddToCart item={filamentCartItem(f)} label={t.add} addedLabel={t.added} disabled={!f.inStock} className="btn" />
          <Link href={`/${locale}/cart`} className="text-link small">
            {t.cartTitle} →
          </Link>
          {f.description && (
            <div className="rich">
              <h2 className="h3-lg">{t.details}</h2>
              <RichText data={f.description} />
            </div>
          )}
        </div>
      </section>
      {related.length > 0 && (
        <section className="wrap section-sm stack-40">
          <h2 className="h3-lg">{t.related}</h2>
          <div className="shop-grid">
            {related.map((r) => (
              <FilamentCard key={r.id} f={r} t={t} locale={locale} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
