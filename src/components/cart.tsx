'use client'

import Link from 'next/link'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

export type CartItem = { id: string; slug: string; title: string; price: number; qty: number; note?: string; /** Page path without locale; defaults to /shop/{slug} */ path?: string }

type Ctx = {
  items: CartItem[]
  count: number
  total: number
  add: (item: Omit<CartItem, 'qty'>) => void
  remove: (id: string) => void
  setQty: (id: string, qty: number) => void
  lastAdded: number
}

const CartContext = createContext<Ctx | null>(null)
const KEY = 'cart.v1'

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [lastAdded, setLastAdded] = useState(0)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) setItems(JSON.parse(raw))
    } catch {}
  }, [])

  const persist = (next: CartItem[]) => {
    setItems(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {}
  }

  const add = useCallback(
    (item: Omit<CartItem, 'qty'>) => {
      const found = items.find((i) => i.id === item.id)
      persist(found ? items.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i)) : [...items, { ...item, qty: 1 }])
      setLastAdded(Date.now())
    },
    [items],
  )
  const remove = useCallback((id: string) => persist(items.filter((i) => i.id !== id)), [items])
  const setQty = useCallback(
    (id: string, qty: number) => persist(items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i))),
    [items],
  )

  const value = useMemo(
    () => ({
      items,
      add,
      remove,
      setQty,
      lastAdded,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((n, i) => n + i.qty * i.price, 0),
    }),
    [items, add, remove, setQty, lastAdded],
  )
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const c = useContext(CartContext)
  if (!c) throw new Error('useCart outside CartProvider')
  return c
}

export function CartCount() {
  return <>{useCart().count}</>
}

export function AddToCart({
  item,
  label,
  addedLabel,
  disabled,
  className = 'btn-outline',
}: {
  item: Omit<CartItem, 'qty'>
  label: string
  addedLabel: string
  disabled?: boolean
  className?: string
}) {
  const { add } = useCart()
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className={className}
      disabled={disabled}
      onClick={() => {
        add(item)
        setDone(true)
        setTimeout(() => setDone(false), 1800)
      }}
    >
      {done ? `✓ ${addedLabel}` : label}
    </button>
  )
}

export function AddedToast({ text, checkout, href }: { text: string; checkout: string; href: string }) {
  const { count, lastAdded } = useCart()
  if (!lastAdded || !count) return null
  return (
    <div role="status" className="toast">
      {text} · {count} · <Link href={href}>{checkout}</Link>
    </div>
  )
}
