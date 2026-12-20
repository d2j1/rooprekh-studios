import Link from 'next/link'

import { Art } from '@/components/Art'
import { AddedToast } from '@/components/cart'
import { GalleryFilter } from '@/components/chrome'
import { CommissionForm } from '@/components/CommissionForm'
import { ProductCard } from '@/components/ProductCard'
import { SITE_URL, type Locale } from '@/i18n/config'
import { SEO, getDict } from '@/i18n/dictionaries'
import { formatINR, getGallery, getProducts, getReviews, getSettings, img } from '@/lib/data'
import { jsonLd } from '@/lib/seo'

export const revalidate = 300

const CAT_LINKS = ['/shop?c=deities', '#commission', '/shop?c=keepsakes', '#commission']
const CAT_VALUES = ['deities', 'portraits', 'keepsakes', 'corporate']

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = getDict(locale)
  const [s, products, gallery, reviews] = await Promise.all([
    getSettings(locale),
    getProducts(locale, { featured: true }),
    getGallery(locale),
    getReviews(locale),
  ])
  const minPrice = (cat: string) => {
    const ps = products.filter((p) => p.category === cat).map((p) => p.price)
    return ps.length ? Math.min(...ps) : null
  }

  const org = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: s.studioName,
    description: SEO[locale].description,
    url: `${SITE_URL}/${locale}`,
    image: img(s.heroImage, 'large')?.url ? `${SITE_URL}${img(s.heroImage, 'large')!.url}` : undefined,
    telephone: s.whatsapp ? `+${s.whatsapp}` : undefined,
    email: s.email || undefined,
    address: { '@type': 'PostalAddress', addressLocality: s.city, addressCountry: 'IN' },
    areaServed: 'IN',
    currenciesAccepted: 'INR',
    paymentAccepted: 'UPI, Credit Card, Debit Card',
    sameAs: [s.social?.instagram, s.social?.youtube].filter(Boolean),
    founder: s.artistName ? { '@type': 'Person', name: s.artistName } : undefined,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(org)} />

      {/* Hero */}
      <section className="wrap hero">
        <div className="hero-copy">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1 className={locale === 'en' ? '' : 'deva-h1'}>
            {t.h1a}
            <em className="accent">{t.h1em}</em>
            {t.h1b}
          </h1>
          <p className="lead">{t.heroP}</p>
          <div className="btn-row">
            <Link href={`/${locale}/shop`} className="btn">
              {t.btnShop}
            </Link>
            <a href="#commission" className="btn-outline">
              {t.btnCommission}
            </a>
          </div>
          <div className="trust">
            <span>✦ {t.trust1}</span>
            <span>✦ {t.trust2}</span>
            <span>✦ {t.trust3}</span>
          </div>
        </div>
        <div className="hero-art">
          <Art pic={img(s.heroImage, 'large')} label={t.eyebrow} priority sizes="(max-width: 700px) 100vw, 45vw" className="tone-a" style={{ aspectRatio: '4 / 5', borderRadius: '240px 240px 6px 6px' }} />
          <Art pic={img(s.workingImage, 'thumb')} label={t.navMaking} sizes="200px" className="hero-badge tone-b" />
        </div>
      </section>

      {/* Shop */}
      <section id="shop" className="wrap section stack-40">
        <div className="section-head">
          <div className="stack-12 max-640">
            <span className="eyebrow">{t.shopEyebrow}</span>
            <h2>
              {t.shopA}
              <em>{t.shopEm}</em>
            </h2>
            <p className="muted body-lg">{t.shopP}</p>
          </div>
          <AddedToast text={t.added} checkout={t.checkout} href={`/${locale}/cart`} />
        </div>
        <div className="shop-grid">
          {products.slice(0, 6).map((p, i) => (
            <ProductCard key={p.id} p={p} t={t} locale={locale} i={i} />
          ))}
        </div>
        <Link href={`/${locale}/shop`} className="text-link">
          {t.shopAll} →
        </Link>
        <div className="bulk">
          <div className="stack-6">
            <h3 className="h3-lg">{t.bulkH}</h3>
            <p className="muted">{t.bulkP}</p>
          </div>
          <a href="#commission" className="btn">
            {t.bulkBtn}
          </a>
        </div>
      </section>

      {/* Artist */}
      <section id="artist" className="dark section-pad">
        <div className="wrap artist">
          <Art pic={img(s.artistPhoto, 'card')} label={s.artistName || ''} className="artist-photo tone-dark" sizes="(max-width: 700px) 100vw, 420px" />
          <div className="stack-24 artist-copy">
            <span className="eyebrow eyebrow-light">{t.artistEyebrow}</span>
            <h2>
              {t.hello}
              <em>{s.artistName}</em>
              {t.helloEnd}
            </h2>
            <p className="story">{s.story || t.story}</p>
            <p className="craft">“{s.craftLine || t.craft}”</p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="work" className="wrap section stack-40">
        <h2>
          {t.studioA}
          <em>{t.studioEm}</em>
          {t.studioB}
        </h2>
        <GalleryFilter
          filters={t.filters}
          showing={t.showing}
          items={gallery.map((g, i) => ({
            key: g.id,
            category: g.category,
            node: (
              <figure className={i % 3 === 1 ? 'offset' : ''}>
                <Art
                  pic={img(g.image)}
                  label={g.title}
                  className={i % 2 ? 'tone-b' : 'tone-a'}
                  style={{ aspectRatio: i % 3 === 2 ? '1 / 1' : '3 / 4', borderRadius: i % 3 === 0 ? '160px 160px 4px 4px' : 4 }}
                />
                <figcaption>
                  <span className="serif fig-title">{g.title}</span>
                  {g.caption && (
                    <>
                      <br />
                      <span className="muted small">{g.caption}</span>
                    </>
                  )}
                </figcaption>
              </figure>
            ),
          }))}
        />
      </section>

      {/* Making */}
      <section id="making" className="sand section-pad">
        <div className="wrap stack-56">
          <div className="stack-16 max-680">
            <h2>
              {t.makingA}
              <em>{t.makingEm}</em>
              {t.makingB}
            </h2>
            <p className="muted body-lg">{t.makingP}</p>
          </div>
          <ol className="steps">
            {t.steps.map(([title, text], i) => (
              <li key={title}>
                <span className="step-n">{['i.', 'ii.', 'iii.', 'iv.'][i]}</span>
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What I make */}
      <section className="wrap section stack-48">
        <h2>
          {t.makeA}
          <em>{t.makeEm}</em>
          {t.makeB}
        </h2>
        <div>
          {t.cats.map(([title, text, cta], i) => {
            const mp = minPrice(CAT_VALUES[i])
            const href = CAT_LINKS[i].startsWith('#') ? CAT_LINKS[i] : `/${locale}${CAT_LINKS[i]}`
            return (
              <div key={title} className="cat-row">
                <h3>{title}</h3>
                <div className="stack-10 cat-body">
                  <p className="muted">{text}</p>
                  <span className="small">
                    {mp !== null && (
                      <>
                        <strong>
                          {t.fromPrice} {formatINR(mp)}
                        </strong>{' '}
                        ·{' '}
                      </>
                    )}
                    <Link href={href}>{cta} →</Link>
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Reviews */}
      {reviews.length > 0 && (
        <section id="reviews" className="dark section-pad">
          <div className="wrap stack-48">
            <h2>
              {t.kindA}
              <em>{t.kindEm}</em>
            </h2>
            <div className="reviews">
              {reviews.map((r) => (
                <blockquote key={r.id}>
                  <p>“{r.quote}”</p>
                  <footer>
                    — {r.name}
                    {r.city && `, ${r.city}`}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Commission */}
      <section id="commission" className="wrap section commission">
        <div className="stack-20 com-copy">
          <h2>
            {t.comA}
            <em>{t.comEm}</em>
          </h2>
          <p className="muted body-lg">{t.comP}</p>
          <p className="contact">
            {s.whatsapp && (
              <>
                WhatsApp <a href={`https://wa.me/${s.whatsapp}`}>+{s.whatsapp}</a>
                <br />
              </>
            )}
            {s.email && (
              <>
                <a href={`mailto:${s.email}`}>{s.email}</a>
                <br />
              </>
            )}
            {t.visits}, {s.city}
          </p>
        </div>
        <div className="com-form">
          <CommissionForm t={t} locale={locale} />
        </div>
      </section>
    </>
  )
}
