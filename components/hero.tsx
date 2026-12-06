import { content, type Lang } from '@/lib/content'

export function Hero({ lang }: { lang: Lang }) {
  const t = content[lang].hero
  return (
    <div className="hero" id="home">
      <div>
        <div className="eyebrow">{t.eyebrow}</div>
        <h1 className="text-balance">{t.title}</h1>
        <p>{t.text}</p>
        <a className="cta" href="#shop">
          {t.cta}
        </a>
      </div>
      <figure>
        <span aria-hidden="true" className="spark">
          ✧
        </span>
        <img alt={t.imageAlt} fetchPriority="high" src="/assets/collection.webp" width={1448} height={1086} />
        <figcaption>{t.caption}</figcaption>
      </figure>
    </div>
  )
}
