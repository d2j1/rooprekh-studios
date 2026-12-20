'use client'

import { useState } from 'react'

import type { Dict } from '@/i18n/dictionaries'

import { type CartItem, useCart } from './cart'

export function PersonaliseAdd({ item, t }: { item: Omit<CartItem, 'qty' | 'note'>; t: Dict }) {
  const { add } = useCart()
  const [note, setNote] = useState('')
  const [done, setDone] = useState(false)
  return (
    <form
      className="stack-12"
      onSubmit={(e) => {
        e.preventDefault()
        if (!note.trim()) return
        // A different note makes a separate cart line.
        add({ ...item, id: `${item.id}:${note.trim()}`, note: note.trim() })
        setDone(true)
        setNote('')
      }}
    >
      <label>
        {t.fName}
        <input value={note} onChange={(e) => setNote(e.target.value)} required maxLength={40} placeholder={t.fNamePh} />
      </label>
      <button type="submit" className="btn">
        {done ? `✓ ${t.added}` : t.personalise}
      </button>
    </form>
  )
}
