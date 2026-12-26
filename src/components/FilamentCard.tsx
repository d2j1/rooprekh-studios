import Link from 'next/link'

import type { Locale } from '@/i18n/config'
import type { Dict } from '@/i18n/dictionaries'
import { firstImage, formatINR } from '@/lib/data'
import { formatWeight, materialLabel } from '@/lib/filament'
import type { Filament } from '@/payload-types'

import { Art } from './Art'
import { AddToCart } from './cart'

/** Photo if one is uploaded, otherwise a drawn spool in the filament's colour. */
export function SpoolImage({ f, priority, sizes }: { f: Filament; priority?: boolean; sizes?: string }) {
  const pic = firstImage(f, sizes ? 'large' : 'card')
  if (pic) return <Art pic={pic} label={f.title} priority={priority} sizes={sizes} style={{ aspectRatio: '1 / 1', borderRadius: 6 }} />
  return (
    <div className="spool-ph" role="img" aria-label={f.title}>
      <span style={{ background: f.colorHex || '#888' }} />
    </div>
  )
}

export const filamentCartItem = (f: Filament) => ({
  id: `filament-${f.id}`,
  slug: f.slug,
  path: `/filament/${f.slug}`,
  title: f.title,
  price: f.price,
})

export function FilamentCard({ f, t, locale }: { f: Filament; t: Dict; locale: Locale }) {
  const href = `/${locale}/filament/${f.slug}`
  return (
    <article className="card">
      <Link href={href} className="card-img" tabIndex={-1} aria-hidden="true">
        <SpoolImage f={f} />
      </Link>
      <div className="card-row">
        <h3 className="prod-name">
          <Link href={href}>{f.title}</Link>
        </h3>
        <span className="price">{formatINR(f.price)}</span>
      </div>
      <span className="muted small">
        {f.colorHex && <span className="swatch" style={{ background: f.colorHex }} aria-hidden="true" />}
        {[materialLabel(f.material), f.colorName, `${f.diameter} mm`, formatWeight(f.weight)].join(' · ')} · {f.inStock ? t.ready : t.soldOut}
      </span>
      <AddToCart item={filamentCartItem(f)} label={t.add} addedLabel={t.added} disabled={!f.inStock} />
    </article>
  )
}
