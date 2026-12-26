import type { CollectionConfig } from 'payload'

import { MATERIALS } from '../lib/filament'

/** Filament spools sold to other makers. One entry per material + colour + spool size. */
export const Filaments: CollectionConfig = {
  slug: 'filaments',
  labels: { singular: 'Filament', plural: 'Filaments' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'material', 'colorName', 'weight', 'price', 'inStock'],
  },
  access: { read: () => true },
  fields: [
    { name: 'title', type: 'text', required: true, localized: true, admin: { description: 'e.g. PLA+ Matte Black 1 kg' } },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: { position: 'sidebar', description: 'Used in the web address, e.g. pla-plus-black-1kg. Lowercase, hyphens only.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'price', type: 'number', required: true, min: 0, admin: { description: 'In rupees, per spool' } },
        { name: 'compareAtPrice', type: 'number', min: 0, admin: { description: 'Optional crossed-out price' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'material', type: 'select', required: true, options: MATERIALS.map((m) => ({ label: m.label, value: m.value })) },
        { name: 'brand', type: 'text', admin: { description: 'Optional, e.g. eSun' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'colorName', type: 'text', required: true, localized: true, admin: { description: 'e.g. Matte black' } },
        { name: 'colorHex', type: 'text', admin: { description: 'Swatch colour, e.g. #1a1a1a' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'diameter', type: 'select', required: true, defaultValue: '1.75', options: [{ label: '1.75 mm', value: '1.75' }, { label: '2.85 mm', value: '2.85' }] },
        { name: 'weight', type: 'number', required: true, defaultValue: 1000, min: 1, admin: { description: 'Net filament weight in grams' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'nozzleTemp', type: 'text', admin: { description: 'e.g. 200–220 °C' } },
        { name: 'bedTemp', type: 'text', admin: { description: 'e.g. 50–60 °C' } },
      ],
    },
    { name: 'summary', type: 'textarea', localized: true, admin: { description: 'One or two lines, shown on cards and in Google results.' } },
    { name: 'description', type: 'richText', localized: true },
    { name: 'images', type: 'upload', relationTo: 'media', hasMany: true, admin: { description: 'First image is the main one.' } },
    { name: 'inStock', type: 'checkbox', defaultValue: true, admin: { position: 'sidebar' } },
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
