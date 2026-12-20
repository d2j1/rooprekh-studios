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

## Deploying to Vercel

Vercel has no permanent disk, so the database lives on **Turso** and photos on **Cloudflare R2**.

1. Import the GitHub repo in Vercel. It runs `npm run vercel-build`, which applies database migrations and then builds.
2. Set the environment variables from `.env.example` (Turso URL + token, R2 keys, `PAYLOAD_SECRET`, `NEXT_PUBLIC_SITE_URL`).
3. After changing a collection, run `npm run migrate:create <name>` and commit the new file in `src/migrations/`.

Commission photos are limited to 4 MB because Vercel rejects requests over 4.5 MB.

## Still to do

- Add Razorpay checkout (cart currently sends the order to WhatsApp).
- Add an email adapter (Resend) and commission notifications.
- Submit `/sitemap.xml` in Google Search Console.
