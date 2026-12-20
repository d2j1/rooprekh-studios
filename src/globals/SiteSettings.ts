import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: { read: () => true },
  fields: [
    { name: 'studioName', type: 'text', required: true, defaultValue: 'Roopreekh Studio' },
    { name: 'artistName', type: 'text', defaultValue: '[Artist name]' },
    { name: 'city', type: 'text', localized: true, defaultValue: '[City]' },
    { name: 'whatsapp', type: 'text', admin: { description: 'With country code, digits only, e.g. 919876543210' } },
    { name: 'email', type: 'email' },
    { name: 'artistPhoto', type: 'upload', relationTo: 'media' },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    { name: 'workingImage', type: 'upload', relationTo: 'media', admin: { description: 'Small round photo of the artist at work' } },
    {
      name: 'story',
      type: 'textarea',
      localized: true,
      admin: { description: 'Leave empty to use the default story text.' },
    },
    { name: 'craftLine', type: 'text', localized: true },
    {
      name: 'social',
      type: 'group',
      fields: [
        { name: 'instagram', type: 'text' },
        { name: 'youtube', type: 'text' },
      ],
    },
  ],
}
