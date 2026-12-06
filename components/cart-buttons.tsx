'use client'

import { content } from '@/lib/content'
import { useCart } from './cart-provider'

export function BagButton() {
  const { lang, count, openCart } = useCart()
  return (
    <button type="button" id="bag" aria-live="polite" onClick={openCart}>
      {content[lang].bag} (
      <span className="bag-count" key={count}>
        {count}
      </span>
      )
    </button>
  )
}

export function AddToBagButton({ productId, children }: { productId: number; children: React.ReactNode }) {
  const { addAndOpen } = useCart()
  return (
    <button type="button" className="add" onClick={() => addAndOpen(productId)}>
      {children}
    </button>
  )
}

export function DiscoverButton({ index, children }: { index: number; children: React.ReactNode }) {
  const { openCharacter } = useCart()
  return (
    <button type="button" className="character" onClick={() => openCharacter(index)}>
      {children}
    </button>
  )
}
