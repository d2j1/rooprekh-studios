import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { s3Storage } from '@payloadcms/storage-s3'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Commissions } from './collections/Commissions'
import { Filaments } from './collections/Filaments'
import { Gallery } from './collections/Gallery'
import { Media } from './collections/Media'
import { Products } from './collections/Products'
import { Reviews } from './collections/Reviews'
import { Users } from './collections/Users'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' · Studio admin' },
  },
  collections: [Products, Filaments, Gallery, Commissions, Reviews, Media, Users],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  // Local: a SQLite file. Production: Turso (libsql://… URL + DATABASE_AUTH_TOKEN).
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || 'file:./rooprekha.db',
      authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
    },
  }),
  plugins: [
    // Uploaded photos go to Cloudflare R2 when R2_BUCKET is set; otherwise to the local media/ folder.
    s3Storage({
      enabled: Boolean(process.env.R2_BUCKET),
      collections: { media: true },
      bucket: process.env.R2_BUCKET || '',
      config: {
        endpoint: process.env.R2_ENDPOINT,
        region: 'auto',
        forcePathStyle: true,
        credentials: {
          accessKeyId: process.env.R2_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || '',
        },
      },
    }),
  ],
  localization: {
    locales: [
      { code: 'en', label: 'English' },
      { code: 'hi', label: 'हिंदी' },
      { code: 'mr', label: 'मराठी' },
    ],
    defaultLocale: 'en',
    fallback: true,
  },
  sharp,
})
