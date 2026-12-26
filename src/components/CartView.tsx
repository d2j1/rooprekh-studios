'use client'

import Link from 'next/link'

import type { Dict } from '@/i18n/dictionaries'

import { useCart } from './cart'

const inr = (n: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)

export function CartView({ t, locale, whatsapp }: { t: Dict; locale: string; whatsapp: string }) {
  const { items, total, remove, setQty } = useCart()
  if (!items.length)
    return (
      <p className="muted body-lg">
        {t.cartEmpty} <Link href={`/${locale}/shop`}>{t.btnShop} →</Link>
      </p>
    )

  const message = [
    'Hello! I would like to order:',
    ...items.map((i) => `• ${i.title}${i.note ? ` (${i.note})` : ''} × ${i.qty} = ${inr(i.price * i.qty)}`),
    `Total: ${inr(total)}`,
  ].join('\n')

  return (
    <div className="stack-24">
      <ul className="cart-list">
        {items.map((i) => (
          <li key={i.id}>
            <div>
              <Link href={`/${locale}${i.path ?? `/shop/${i.slug}`}`} className="serif fig-title">
                {i.title}
              </Link>
              {i.note && <div className="small muted">“{i.note}”</div>}
            </div>
            <input
              type="number"
              min={1}
              max={99}
              value={i.qty}
              aria-label="Quantity"
              onChange={(e) => setQty(i.id, Number(e.target.value) || 1)}
              className="qty"
            />
            <span className="price">{inr(i.price * i.qty)}</span>
            <button type="button" className="link-btn small" onClick={() => remove(i.id)}>
              {t.remove}
            </button>
          </li>
        ))}
      </ul>
      <div className="cart-total">
        <span>{t.total}</span>
        <span className="price price-lg">{inr(total)}</span>
      </div>
      <p className="muted">{t.checkoutSoon}</p>
      {whatsapp && (
        <a className="btn" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener">
          {t.sendWhatsApp}
        </a>
      )}
    </div>
  )
}
