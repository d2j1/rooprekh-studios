import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Art } from '@/components/Art'
import { AddToCart } from '@/components/cart'
import { PersonaliseAdd } from '@/components/PersonaliseAdd'
import { ProductCard } from '@/components/ProductCard'
import { SITE_URL, type Locale } from '@/i18n/config'
import { getDict } from '@/i18n/dictionaries'
import { firstImage, formatINR, getProduct, getProducts, getSettings, img } from '@/lib/data'
import { alternates, jsonLd } from '@/lib/seo'

export const revalidate = 300

type Params = Promise<{ locale: Locale; slug: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params
  const p = await getProduct(locale, slug)
  if (!p) return {}
  const pic = firstImage(p, 'large')
  const description = p.seo?.description || p.summary || [p.title, p.size, p.finish].filter(Boolean).join(' · ')
  return {
    title: p.seo?.title || p.title,
    description,
    alternates: alternates(locale, `/shop/${p.slug}`),
    openGraph: { type: 'website', title: p.title, description, images: pic ? [{ url: pic.url, width: pic.width, height: pic.height, alt: pic.alt }] : undefined },
  }
}

export default async function ProductPage({ params }: { params: Params }) {
  const { locale, slug } = await params
  const [p, s] = await Promise.all([getProduct(locale, slug), getSettings(locale)])
  if (!p) notFound()
  const t = getDict(locale)
  const pics = (p.images || []).map((m) => img(m, 'large')).filter(Boolean) as NonNullable<ReturnType<typeof img>>[]
  const related = (await getProducts(locale, { category: p.category })).filter((x) => x.id !== p.id).slice(0, 3)
  const url = `${SITE_URL}/${locale}/shop/${p.slug}`

  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.title,
      description: p.summary || undefined,
      sku: String(p.id),
      image: pics.map((x) => `${SITE_URL}${x.url}`),
      brand: { '@type': 'Brand', name: s.studioName },
      category: p.category,
      offers: {
        '@type': 'Offer',
        url,
        priceCurrency: 'INR',
        price: p.price,
        availability: p.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: { '@type': 'Organization', name: s.studioName },
        shippingDetails: { '@type': 'OfferShippingDetails', shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'IN' } },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: t.home, item: `${SITE_URL}/${locale}` },
        { '@type': 'ListItem', position: 2, name: t.navShop, item: `${SITE_URL}/${locale}/shop` },
        { '@type': 'ListItem', position: 3, name: p.title, item: url },
      ],
    },
  ]

  const item = { id: String(p.id), slug: p.slug, title: p.title, price: p.price }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <section className="wrap section product">
        <div className="product-media">
          {pics.length ? (
            pics.map((pic, i) => <Art key={pic.url} pic={pic} label={p.title} priority={i === 0} sizes="(max-width: 700px) 100vw, 55vw" style={{ aspectRatio: '1 / 1', borderRadius: 6 }} />)
          ) : (
            <Art pic={null} label={p.title} className="tone-a" style={{ aspectRatio: '1 / 1', borderRadius: 6 }} />
          )}
        </div>
        <div className="product-info stack-20">
          <nav aria-label="Breadcrumb" className="small">
            <Link href={`/${locale}/shop`}>{t.backToShop}</Link>
          </nav>
          <h1 className="h1-page">{p.title}</h1>
          <span className="price price-lg">
            {formatINR(p.price)}
            {p.compareAtPrice ? <s className="muted"> {formatINR(p.compareAtPrice)}</s> : null}
          </span>
          {p.summary && <p className="body-lg muted">{p.summary}</p>}
          <dl className="specs">
            {p.size && (
              <>
                <dt>{t.size}</dt>
                <dd>{p.size}</dd>
              </>
            )}
            {p.finish && (
              <>
                <dt>{t.finish}</dt>
                <dd>{p.finish}</dd>
              </>
            )}
          </dl>
          <span className="small muted">{!p.inStock ? t.soldOut : p.personalisable ? t.madeIn.replace('{n}', String(p.leadTimeDays ?? 3)) : t.ready}</span>
          {p.personalisable ? (
            <PersonaliseAdd item={item} t={t} />
          ) : (
            <AddToCart item={item} label={t.add} addedLabel={t.added} disabled={!p.inStock} className="btn" />
          )}
          <Link href={`/${locale}/cart`} className="text-link small">
            {t.cartTitle} →
          </Link>
          {p.description && (
            <div className="rich">
              <h2 className="h3-lg">{t.details}</h2>
              <RichText data={p.description} />
            </div>
          )}
          <ul className="trust trust-list">
            <li>✦ {t.trust1}</li>
            <li>✦ {t.trust2}</li>
            <li>✦ {t.trust3}</li>
          </ul>
        </div>
      </section>
      {related.length > 0 && (
        <section className="wrap section-sm stack-40">
          <h2 className="h3-lg">{t.related}</h2>
          <div className="shop-grid">
            {related.map((r, i) => (
              <ProductCard key={r.id} p={r} t={t} locale={locale} i={i} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
