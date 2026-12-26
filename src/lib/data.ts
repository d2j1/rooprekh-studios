import config from '@payload-config'
import { cache } from 'react'
import { getPayload } from 'payload'

import type { Locale } from '@/i18n/config'
import type { Media, Product } from '@/payload-types'

export const payload = () => getPayload({ config })

export const getSettings = cache(async (locale: Locale) => {
  const p = await payload()
  return p.findGlobal({ slug: 'site-settings', locale, depth: 1 })
})

export const getProducts = cache(async (locale: Locale, opts: { featured?: boolean; category?: string } = {}) => {
  const p = await payload()
  const where: Record<string, unknown> = {}
  if (opts.featured) where.featured = { equals: true }
  if (opts.category) where.category = { equals: opts.category }
  const res = await p.find({ collection: 'products', locale, depth: 1, limit: 100, sort: '-updatedAt', where: where as never })
  return res.docs
})

export const getProduct = cache(async (locale: Locale, slug: string) => {
  const p = await payload()
  const res = await p.find({ collection: 'products', locale, depth: 1, limit: 1, where: { slug: { equals: slug } } })
  return res.docs[0] ?? null
})

export const getFilaments = cache(async (locale: Locale, opts: { material?: string } = {}) => {
  const p = await payload()
  const where = opts.material ? { material: { equals: opts.material } } : {}
  const res = await p.find({ collection: 'filaments', locale, depth: 1, limit: 200, sort: ['material', 'price'], where: where as never })
  return res.docs
})

export const getFilament = cache(async (locale: Locale, slug: string) => {
  const p = await payload()
  const res = await p.find({ collection: 'filaments', locale, depth: 1, limit: 1, where: { slug: { equals: slug } } })
  return res.docs[0] ?? null
})

export const getGallery = cache(async (locale: Locale) => {
  const p = await payload()
  return (await p.find({ collection: 'gallery', locale, depth: 1, limit: 60 })).docs
})

export const getReviews = cache(async (locale: Locale) => {
  const p = await payload()
  return (await p.find({ collection: 'reviews', locale, limit: 6, where: { published: { equals: true } } })).docs
})

/** Returns a usable image (url, alt, width, height) from an upload field, or null. */
export function img(m: unknown, size: 'thumb' | 'card' | 'large' = 'card') {
  if (!m || typeof m !== 'object') return null
  const media = m as Media
  const s = media.sizes?.[size]
  const url = s?.url || media.url
  if (!url) return null
  return {
    url,
    alt: media.alt || '',
    width: (s?.url ? s.width : media.width) || 900,
    height: (s?.url ? s.height : media.height) || 900,
  }
}

export const firstImage = (p: Pick<Product, 'images'>, size: 'thumb' | 'card' | 'large' = 'card') => img(p.images?.[0], size)

export const formatINR = (n: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)
