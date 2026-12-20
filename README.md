# Rooprekha: 3D design studio site

Shop and showcase for hand-sculpted, 3D-printed idols, portraits and keepsakes.
Next.js 16 + Payload CMS 3 in one app. English, Hindi and Marathi are served at `/en`, `/hi` and `/mr`.

## Run locally

Requires Node 24+.

```bash
npm install
npm run seed     # first time only: sample products + gallery
npm run dev      # http://localhost:3000  ·  admin: http://localhost:3000/admin
```

On first visit to `/admin`, create the owner account.

## Where things are

| What | Where |
|---|---|
| Products, gallery, reviews, commission requests, site settings | `/admin` (Payload) |
| Collections (data model) | `src/collections/`, `src/globals/` |
| UI text in 3 languages | `src/i18n/dictionaries.ts` |
| Pages | `src/app/(frontend)/[locale]/` |
| Styles | `src/app/(frontend)/styles.css` |
| Language redirect (`/` → `/en`) | `src/proxy.ts` |
| Sitemap / robots | `src/app/sitemap.ts`, `src/app/robots.ts` |

Every product, gallery piece and media alt text has an English, Hindi and Marathi version.
Switch language in the admin with the locale selector at the top of the edit page.

## Before going live

- Switch `@payloadcms/db-sqlite` → `@payloadcms/db-postgres` in `src/payload.config.ts` (Neon / Supabase).
- Move media uploads to cloud storage (`@payloadcms/storage-s3` for Cloudflare R2, or Cloudinary).
- Set `NEXT_PUBLIC_SITE_URL` to the real domain, and a strong `PAYLOAD_SECRET`.
- Add Razorpay checkout (cart currently sends the order to WhatsApp).
- Add an email adapter (Resend) and commission notifications.
- Submit `/sitemap.xml` in Google Search Console.
