'use server'

import { isLocale } from '@/i18n/config'
import { payload } from '@/lib/data'

const KINDS = ['idol', 'portrait', 'keepsake', 'corporate', 'other'] as const
const SIZES = ['palm', 'shelf', 'statement', 'grand'] as const
const MAX_FILE = 4 * 1024 * 1024 // Vercel caps request bodies at 4.5 MB

export type CommissionState = { ok: boolean; error?: string } | null

export async function createCommission(_prev: CommissionState, form: FormData): Promise<CommissionState> {
  // Honeypot: bots fill hidden fields.
  if (String(form.get('website') || '')) return { ok: true }

  const name = String(form.get('name') || '').trim().slice(0, 120)
  const whatsapp = String(form.get('whatsapp') || '').trim().slice(0, 30)
  const details = String(form.get('details') || '').trim().slice(0, 4000)
  const kind = String(form.get('kind') || '')
  const size = String(form.get('size') || '')
  const locale = String(form.get('locale') || 'en')

  if (!name || !/^[+\d][\d\s-]{6,}$/.test(whatsapp)) return { ok: false, error: 'invalid' }

  try {
    const p = await payload()
    let reference: number | undefined
    const file = form.get('photo')
    if (file instanceof File && file.size > 0) {
      if (file.size > MAX_FILE || !file.type.startsWith('image/')) return { ok: false, error: 'file' }
      const media = await p.create({
        collection: 'media',
        data: { alt: `Commission reference from ${name}` },
        file: { data: Buffer.from(await file.arrayBuffer()), mimetype: file.type, name: file.name, size: file.size },
        overrideAccess: true,
      })
      reference = media.id as number
    }
    await p.create({
      collection: 'commissions',
      overrideAccess: true,
      data: {
        name,
        whatsapp,
        details,
        kind: (KINDS as readonly string[]).includes(kind) ? (kind as (typeof KINDS)[number]) : 'other',
        size: (SIZES as readonly string[]).includes(size) ? (size as (typeof SIZES)[number]) : undefined,
        reference,
        locale: isLocale(locale) ? locale : 'en',
        status: 'new',
      },
    })
    return { ok: true }
  } catch (e) {
    console.error('commission failed', e)
    return { ok: false, error: 'server' }
  }
}
