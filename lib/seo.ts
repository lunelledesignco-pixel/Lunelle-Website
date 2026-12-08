import type { Metadata, Viewport } from 'next'
import type { Lang } from './content'

const seo = {
  en: {
    title: 'Lunelle | Zodiac Dreamkeepers – Collectible Figurines',
    description:
      'Discover Lunelle’s dreamy Chinese zodiac collectible figurines. Meet the rabbit, tiger and pig in our first pastel collection, currently in development.',
    locale: 'en_CA',
  },
  fr: {
    title: 'Lunelle | Les gardiens des rêves – Figurines de collection',
    description:
      'Découvrez les figurines de collection Lunelle inspirées du zodiaque chinois. Rencontrez le lapin, le tigre et le cochon de notre collection pastel en développement.',
    locale: 'fr_CA',
  },
} as const

// Pages stay noindex until the approved launch (see README).
export function buildMetadata(lang: Lang): Metadata {
  const s = seo[lang]
  return {
    title: s.title,
    description: s.description,
    robots: { index: false, follow: false },
    icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
    openGraph: {
      title: s.title,
      description: s.description,
      type: 'website',
      siteName: 'Lunelle',
      locale: s.locale,
    },
    twitter: { card: 'summary' },
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#E9E0F7',
}
