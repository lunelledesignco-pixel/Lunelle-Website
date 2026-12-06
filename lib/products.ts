import type { Lang } from './content'

type Localized = Record<Lang, string>

export type Product = {
  id: number
  name: Localized
  /** Proposed price in CAD cents. Demo only — no real payments. */
  price: number
  img: string
}

export type Character = {
  productId: number
  tag: Localized
  title: Localized
  description: Localized
  imageAlt: Localized
  width: number
  height: number
  profile?: { label: Localized; value: Localized }[]
}

export const profileHeading: Localized = { en: 'Get to know me ♡', fr: 'Apprends à me connaître ♡' }

export const products: Product[] = [
  { id: 0, name: { en: 'Rabbit', fr: 'Lapin' }, price: 2499, img: '/assets/rabbit.webp' },
  { id: 1, name: { en: 'Tiger', fr: 'Tigre' }, price: 2499, img: '/assets/tiger.webp' },
  { id: 2, name: { en: 'Pig', fr: 'Cochon' }, price: 2499, img: '/assets/pig.webp' },
  { id: 3, name: { en: 'Dreamkeeper Trio', fr: 'Trio des gardiens' }, price: 6999, img: '/assets/collection.webp' },
]

export const TRIO_ID = 3
export const DEMO_SHIPPING = 899

export const characters: Character[] = [
  {
    productId: 0,
    tag: { en: 'Rabbit · Hope', fr: 'Lapin · Espoir' },
    title: { en: 'The Gentle Dreamer', fr: 'Le rêveur tendre' },
    description: {
      en: 'A gentle little companion who symbolizes hope.',
      fr: 'Un compagnon tendre qui symbolise l’espoir.',
    },
    imageAlt: { en: 'Rabbit concept', fr: 'Illustration du lapin Lunelle' },
    width: 208,
    height: 250,
    profile: [
      {
        label: { en: 'Personality', fr: 'Personnalité' },
        value: { en: 'Sweet, shy & thoughtful', fr: 'Douce, timide et attentionnée' },
      },
      { label: { en: 'Favourite colour', fr: 'Couleur préférée' }, value: { en: 'Pink', fr: 'Rose' } },
      { label: { en: 'Favourite food', fr: 'Plat préféré' }, value: { en: 'French fries', fr: 'Les frites' } },
      { label: { en: 'Hobby', fr: 'Passe-temps' }, value: { en: 'Playing video games', fr: 'Jouer aux jeux vidéo' } },
      {
        label: { en: 'Quirk', fr: 'Petite manie' },
        value: { en: 'Always says “one more game”', fr: 'Dit toujours « encore une partie »' },
      },
      {
        label: { en: 'Dream', fr: 'Rêve' },
        value: { en: 'To collect cute mechanical keyboards', fr: 'Collectionner de jolis claviers mécaniques' },
      },
    ],
  },
  {
    productId: 1,
    tag: { en: 'Tiger · Courage', fr: 'Tigre · Courage' },
    title: { en: 'The Curious Explorer', fr: 'L’explorateur curieux' },
    description: {
      en: 'A brave companion who symbolizes courage.',
      fr: 'Un compagnon brave qui symbolise le courage.',
    },
    imageAlt: { en: 'Tiger concept', fr: 'Illustration du tigre Lunelle' },
    width: 210,
    height: 250,
  },
  {
    productId: 2,
    tag: { en: 'Pig · Happiness', fr: 'Cochon · Bonheur' },
    title: { en: 'The Little Daydreamer', fr: 'Le petit rêveur' },
    description: {
      en: 'A cozy companion who symbolizes happiness.',
      fr: 'Un compagnon doux qui symbolise le bonheur.',
    },
    imageAlt: { en: 'Pig concept', fr: 'Illustration du cochon Lunelle' },
    width: 219,
    height: 233,
  },
]

export function formatPrice(cents: number, lang: Lang) {
  return new Intl.NumberFormat(lang === 'en' ? 'en-CA' : 'fr-CA', {
    style: 'currency',
    currency: 'CAD',
  }).format(cents / 100)
}

/** Static label matching the original pages: "$24.99 CAD" / "24,99 $ CA". */
export function priceLabel(cents: number, lang: Lang) {
  const amount = (cents / 100).toFixed(2)
  return lang === 'en' ? `$${amount} CAD` : `${amount.replace('.', ',')} $ CA`
}
