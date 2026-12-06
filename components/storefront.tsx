import type { Lang } from '@/lib/content'
import { CartProvider } from './cart-provider'
import { Hero } from './hero'
import { ShopSection } from './shop-section'
import { SiteHeader } from './site-header'
import { Faq, SiteFooter, Story } from './story-faq-footer'

export function Storefront({ lang }: { lang: Lang }) {
  return (
    <CartProvider lang={lang}>
      <SiteHeader lang={lang} />
      <main id="main-content">
        <Hero lang={lang} />
        <ShopSection lang={lang} />
        <Story lang={lang} />
        <Faq lang={lang} />
      </main>
      <SiteFooter lang={lang} />
    </CartProvider>
  )
}
