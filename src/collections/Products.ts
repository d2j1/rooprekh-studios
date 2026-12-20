import type { CollectionConfig } from 'payload'

import { CATEGORIES } from '../lib/categories'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'price', 'inStock', 'updatedAt'],
  },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { position: 'sidebar', description: 'Used in the web address, e.g. ganesha-seated. Lowercase, hyphens only.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'price', type: 'number', required: true, min: 0, admin: { description: 'In rupees' } },
        { name: 'compareAtPrice', type: 'number', min: 0, admin: { description: 'Optional crossed-out price' } },
      ],
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: CATEGORIES.map((c) => ({ label: c.label, value: c.value })),
    },
    {
      type: 'row',
      fields: [
        { name: 'size', type: 'text', localized: true, admin: { description: 'e.g. 6 in' } },
        { name: 'finish', type: 'text', localized: true, admin: { description: 'e.g. gold finish' } },
      ],
    },
    { name: 'summary', type: 'textarea', localized: true, admin: { description: 'One or two lines, shown on cards and in Google results.' } },
    { name: 'description', type: 'richText', localized: true },
    {
      name: 'images',
      type: 'upload',
      relationTo: 'media',
      hasMany: true,
      admin: { description: 'First image is the main one.' },
    },
    {
      name: 'model3d',
      type: 'text',
      admin: { position: 'sidebar', description: 'Optional URL to a .glb file for the rotating 3D preview.' },
    },
    { name: 'inStock', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
    {
      name: 'personalisable',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Customer adds a name or photo (keychains, portraits).' },
    },
    { name: 'leadTimeDays', type: 'number', defaultValue: 3, admin: { position: 'sidebar', description: 'Days to make/ship' } },
    { name: 'featured', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar', description: 'Show on the home page' } },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'title', type: 'text', localized: true },
        { name: 'description', type: 'textarea', localized: true },
      ],
    },
  ],
}
