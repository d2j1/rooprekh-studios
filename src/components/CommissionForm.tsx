'use client'

import { useActionState } from 'react'

import { createCommission, type CommissionState } from '@/app/(frontend)/[locale]/actions'
import type { Dict } from '@/i18n/dictionaries'

const KINDS = ['idol', 'portrait', 'keepsake', 'corporate', 'other']
const SIZES = ['palm', 'shelf', 'statement', 'grand']

export function CommissionForm({ t, locale }: { t: Dict; locale: string }) {
  const [state, action, pending] = useActionState<CommissionState, FormData>(createCommission, null)

  if (state?.ok)
    return (
      <div className="form-done" role="status">
        <h3>{t.thanks}</h3>
        <p className="muted">{t.thanksP}</p>
      </div>
    )

  return (
    <form action={action} className="form-grid">
      <input type="hidden" name="locale" value={locale} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <label>
        {t.fName}
        <input name="name" required autoComplete="name" placeholder={t.fNamePh} />
      </label>
      <label>
        WhatsApp
        <input name="whatsapp" type="tel" required autoComplete="tel" placeholder="+91" inputMode="tel" />
      </label>
      <label>
        {t.fWhat}
        <select name="kind">
          {t.whatOpts.map((o, i) => (
            <option key={KINDS[i]} value={KINDS[i]}>
              {o}
            </option>
          ))}
        </select>
      </label>
      <label>
        {t.fSize}
        <select name="size">
          {t.sizeOpts.map((o, i) => (
            <option key={SIZES[i]} value={SIZES[i]}>
              {o}
            </option>
          ))}
        </select>
      </label>
      <label className="full">
        {t.fTell}
        <textarea name="details" rows={3} placeholder={t.fTellPh} />
      </label>
      <label className="full">
        {t.fPhoto}
        <input name="photo" type="file" accept="image/*" />
      </label>
      {state && !state.ok && (
        <p className="full error" role="alert">
          {t.fError}
        </p>
      )}
      <button type="submit" className="btn full" disabled={pending}>
        {pending ? t.fSending : t.fSend}
      </button>
    </form>
  )
}
