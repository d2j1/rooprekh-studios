import type { CollectionConfig } from 'payload'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'city', 'rating', 'published'] },
  access: { read: ({ req }) => (req.user ? true : { published: { equals: true } }) },
  fields: [
    { name: 'quote', type: 'textarea', required: true, localized: true, admin: { description: "A real message from a client, in their own words." } },
    { type: 'row', fields: [{ name: 'name', type: 'text', required: true }, { name: 'city', type: 'text' }] },
    { name: 'rating', type: 'number', min: 1, max: 5, defaultValue: 5 },
    { name: 'product', type: 'relationship', relationTo: 'products' },
    { name: 'published', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
  ],
}
