import type { CollectionConfig } from 'payload'

/** Requests sent from the "Commission a piece" form. Created only by the server action. */
export const Commissions: CollectionConfig = {
  slug: 'commissions',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'whatsapp', 'kind', 'status', 'createdAt'],
  },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { type: 'row', fields: [{ name: 'name', type: 'text', required: true }, { name: 'whatsapp', type: 'text', required: true }] },
    {
      type: 'row',
      fields: [
        {
          name: 'kind',
          type: 'select',
          options: [
            { label: 'Idol for mandir', value: 'idol' },
            { label: 'Portrait', value: 'portrait' },
            { label: 'Keychains / keepsakes', value: 'keepsake' },
            { label: 'Company gifts', value: 'corporate' },
            { label: 'Something else', value: 'other' },
          ],
        },
        {
          name: 'size',
          type: 'select',
          options: [
            { label: 'Palm (≤4 in)', value: 'palm' },
            { label: 'Shelf (4–8 in)', value: 'shelf' },
            { label: 'Statement (8–12 in)', value: 'statement' },
            { label: 'Grand (12 in+)', value: 'grand' },
          ],
        },
      ],
    },
    { name: 'details', type: 'textarea' },
    { name: 'reference', type: 'upload', relationTo: 'media' },
    { name: 'locale', type: 'text', admin: { readOnly: true, position: 'sidebar' } },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'new',
      admin: { position: 'sidebar' },
      options: [
        { label: 'New', value: 'new' },
        { label: 'Sketch sent', value: 'sketched' },
        { label: 'Quoted', value: 'quoted' },
        { label: 'In progress', value: 'making' },
        { label: 'Delivered', value: 'delivered' },
        { label: 'Closed', value: 'closed' },
      ],
    },
    { name: 'notes', type: 'textarea', admin: { description: 'Private studio notes' } },
  ],
}
