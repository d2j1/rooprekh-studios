import type { MetadataRoute } from 'next'

import { LOCALE_TAGS, LOCALES, SITE_URL } from '@/i18n/config'
import { payload } from '@/lib/data'

export const revalidate = 3600

const entry = (path: string, lastModified?: string, priority = 0.7): MetadataRoute.Sitemap =>
  LOCALES.map((l) => ({
    url: `${SITE_URL}/${l}${path}`,
    lastModified,
    priority,
    alternates: {
      languages: Object.fromEntries([...LOCALES.map((x) => [LOCALE_TAGS[x], `${SITE_URL}/${x}${path}`]), ['x-default', `${SITE_URL}/en${path}`]]),
    },
  }))

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const p = await payload()
  const products = await p.find({ collection: 'products', limit: 1000, depth: 0, select: { slug: true, updatedAt: true } })
  const filaments = await p.find({ collection: 'filaments', limit: 1000, depth: 0, select: { slug: true, updatedAt: true } })
  return [
    ...entry('', undefined, 1),
    ...entry('/shop', undefined, 0.9),
    ...products.docs.flatMap((d) => entry(`/shop/${d.slug}`, d.updatedAt, 0.8)),
    ...entry('/filament', undefined, 0.8),
    ...filaments.docs.flatMap((d) => entry(`/filament/${d.slug}`, d.updatedAt, 0.7)),
  ]
}
