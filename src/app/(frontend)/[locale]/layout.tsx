import type { Metadata, Viewport } from 'next'
import { Fraunces, Karla, Mukta, Tiro_Devanagari_Hindi } from 'next/font/google'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CartCount, CartProvider } from '@/components/cart'
import { LangSwitcher } from '@/components/chrome'
import { LOCALE_TAGS, LOCALES, SITE_URL, isLocale } from '@/i18n/config'
import { SEO, getDict } from '@/i18n/dictionaries'
import { getSettings } from '@/lib/data'
import { alternates } from '@/lib/seo'

import '../styles.css'

const fraunces = Fraunces({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--f-serif', display: 'swap' })
const karla = Karla({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--f-sans', display: 'swap' })
const mukta = Mukta({ subsets: ['devanagari', 'latin'], weight: ['400', '500', '700'], variable: '--f-deva', display: 'swap' })
const tiro = Tiro_Devanagari_Hindi({ subsets: ['devanagari'], weight: '400', style: ['normal', 'italic'], variable: '--f-deva-serif', display: 'swap' })

export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }))
export const dynamicParams = false

export const viewport: Viewport = { themeColor: '#F3EBDD' }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const s = await getSettings(locale)
  const seo = SEO[locale]
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${s.studioName} · ${seo.title}`, template: `%s · ${s.studioName}` },
    description: seo.description,
    alternates: alternates(locale),
    openGraph: { type: 'website', siteName: s.studioName, locale: LOCALE_TAGS[locale].replace('-', '_'), title: seo.title, description: seo.description },
    twitter: { card: 'summary_large_image' },
    robots: { index: true, follow: true },
  }
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const t = getDict(locale)
  const s = await getSettings(locale)

  return (
    <html lang={locale} className={`${fraunces.variable} ${karla.variable} ${mukta.variable} ${tiro.variable}`}>
      <body>
        <CartProvider>
          <a href="#main" className="skip">
            Skip to content
          </a>
          <header className="site-header wrap">
            <Link href={`/${locale}`} className="brand">
              {s.studioName}
            </Link>
            <nav aria-label="Main">
              <Link href={`/${locale}/shop`} className="strong">
                {t.navShop}
              </Link>
              <Link href={`/${locale}/filament`} className="strong">
                {t.navFilament}
              </Link>
              <Link href={`/${locale}#artist`} className="nav-more">
                {t.navArtist}
              </Link>
              <Link href={`/${locale}#work`} className="nav-more">
                {t.navWork}
              </Link>
              <Link href={`/${locale}#making`} className="nav-more">
                {t.navMaking}
              </Link>
              <Link href={`/${locale}#commission`} className="nav-more accent-line">
                {t.navCommission}
              </Link>
              <LangSwitcher locale={locale} />
              <Link href={`/${locale}/cart`} className="cart-pill" aria-label={t.cart}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z" />
                  <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                </svg>
                {t.cart} · <CartCount />
              </Link>
            </nav>
          </header>
          <main id="main">{children}</main>
          <footer className="site-footer">
            <div className="wrap footer-row">
              <span className="brand small-brand">{s.studioName}</span>
              <div className="footer-links">
                {s.social?.instagram && <a href={s.social.instagram} rel="me noopener">Instagram</a>}
                {s.whatsapp && <a href={`https://wa.me/${s.whatsapp}`} rel="noopener">WhatsApp</a>}
                {s.social?.youtube && <a href={s.social.youtube} rel="me noopener">YouTube</a>}
              </div>
              <span>{t.footerMade.replace('{city}', s.city || '')}</span>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  )
}
