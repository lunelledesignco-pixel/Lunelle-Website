'use client'

import { content } from '@/lib/content'
import { characters } from '@/lib/products'
import { useCart } from './cart-provider'

export function CharacterDialog({ ref, index }: { ref: React.Ref<HTMLDialogElement>; index: number | null }) {
  const { lang } = useCart()
  const character = index === null ? null : characters[index]

  return (
    <dialog ref={ref} aria-labelledby="mt">
      <h2 id="mt">{character?.title[lang]}</h2>
      <p>{character?.description[lang]}</p>
      <form method="dialog">
        <button>{content[lang].close}</button>
      </form>
    </dialog>
  )
}
