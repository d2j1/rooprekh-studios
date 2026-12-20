import type { CollectionConfig } from 'payload'

import { CATEGORIES } from '../lib/categories'

export const Gallery: CollectionConfig = {
  slug: 'gallery',
  labels: { singular: 'Gallery piece', plural: 'Gallery' },
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'category', 'order'] },
  access: { read: () => true },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    { name: 'caption', type: 'text', localized: true, admin: { description: 'e.g. 12 in · hand-painted gold' } },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: CATEGORIES.map((c) => ({ label: c.label, value: c.value })),
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
