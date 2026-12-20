import Link from 'next/link'

import type { Locale } from '@/i18n/config'
import type { Dict } from '@/i18n/dictionaries'
import { firstImage, formatINR } from '@/lib/data'
import type { Product } from '@/payload-types'

import { Art } from './Art'
import { AddToCart } from './cart'

export function ProductCard({ p, t, locale, i = 0 }: { p: Product; t: Dict; locale: Locale; i?: number }) {
  const href = `/${locale}/shop/${p.slug}`
  const meta = [p.size, p.finish].filter(Boolean).join(' · ')
  const status = !p.inStock ? t.soldOut : p.personalisable ? t.madeIn.replace('{n}', String(p.leadTimeDays ?? 3)) : t.ready
  return (
    <article className="card">
      <Link href={href} className="card-img" tabIndex={-1} aria-hidden="true">
        <Art pic={firstImage(p)} label={p.title} className={i % 2 ? 'tone-b' : 'tone-a'} style={{ aspectRatio: '1 / 1', borderRadius: 6 }} />
      </Link>
      <div className="card-row">
        <h3 className="prod-name">
          <Link href={href}>{p.title}</Link>
        </h3>
        <span className="price">{formatINR(p.price)}</span>
      </div>
      <span className="muted small">
        {meta && `${meta} · `}
        {status}
      </span>
      {p.personalisable ? (
        <Link href={href} className="btn-outline">
          {t.personalise}
        </Link>
      ) : (
        <AddToCart
          item={{ id: String(p.id), slug: p.slug, title: p.title, price: p.price }}
          label={t.add}
          addedLabel={t.added}
          disabled={!p.inStock}
        />
      )}
    </article>
  )
}
