import type { Metadata } from 'next'

import { CartView } from '@/components/CartView'
import type { Locale } from '@/i18n/config'
import { getDict } from '@/i18n/dictionaries'
import { getSettings } from '@/lib/data'

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params
  return { title: getDict(locale).cartTitle, robots: { index: false } }
}

export default async function CartPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params
  const t = getDict(locale)
  const s = await getSettings(locale)
  return (
    <section className="wrap section stack-40 max-760">
      <h1 className="h1-page">{t.cartTitle}</h1>
      <CartView t={t} locale={locale} whatsapp={s.whatsapp || ''} />
    </section>
  )
}
