import { content, type Lang } from '@/lib/content'
import { characters, priceLabel, products, TRIO_ID } from '@/lib/products'
import { AddToBagButton, DiscoverButton } from './cart-buttons'

export function ShopSection({ lang }: { lang: Lang }) {
  const t = content[lang].shop
  return (
    <section id="shop">
      <div className="center">
        <div className="eyebrow">{t.eyebrow}</div>
        <h2 className="text-balance">{t.title}</h2>
        <p>{t.text}</p>
      </div>
      <div className="cards">
        {characters.map((c, i) => {
          const product = products[c.productId]
          return (
            <article className="card" key={product.id}>
              <img
                alt={c.imageAlt[lang]}
                decoding="async"
                loading="lazy"
                src={product.img}
                width={c.width}
                height={c.height}
              />
              <p className="tag">{c.tag[lang]}</p>
              <h3>{c.title[lang]}</h3>
              <p className="price">{priceLabel(product.price, lang)}</p>
              <AddToBagButton productId={product.id}>{t.add}</AddToBagButton>{' '}
              <DiscoverButton index={i}>{t.discover}</DiscoverButton>
            </article>
          )
        })}
      </div>
      <div className="bundle center">
        <h3>{t.bundleTitle}</h3>
        <p>
          {t.bundleText} · {priceLabel(products[TRIO_ID].price, lang)}
        </p>
        <AddToBagButton productId={TRIO_ID}>{t.bundleAdd}</AddToBagButton>
      </div>
      <p className="small center" style={{ marginTop: 20 }}>
        {t.disclaimer}
      </p>
    </section>
  )
}
