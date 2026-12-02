import './index.css'
import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { SiteHeader } from '@/components/SiteHeader'
import { articles, getArticle } from '@/data/articles'
import { animateFavicon } from './favicon'

animateFavicon()

function articleHref(slug: string) {
  return `/articles.html?slug=${encodeURIComponent(slug)}`
}

function setMeta(attr: 'property' | 'name', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

function ArticlesIndex() {
  return (
    <main className="rail section" id="main">
      <div className="article-index">
        <h1 className="article-index-title">Articles</h1>
        <p className="article-index-lede">
          Writing on products, craft, and the systems underneath them.
        </p>
        <ul className="article-list">
          {articles.map((article) => {
            const thumb = article.thumbnail ?? article.cover
            return (
            <li key={article.slug}>
              <a className="article-list-link" href={articleHref(article.slug)}>
                {thumb ? (
                  <img
                    className="article-cover-thumb"
                    src={thumb.src}
                    alt={thumb.alt}
                    width={288}
                    height={162}
                    loading="lazy"
                  />
                ) : null}
                <span className="article-list-text">
                  <span className="article-list-date">{article.dateLabel}</span>
                  <span className="article-list-title">{article.title}</span>
                  {article.dek ? <span className="article-list-dek">{article.dek}</span> : null}
                </span>
              </a>
            </li>
            )
          })}
        </ul>
      </div>
    </main>
  )
}

function ArticleDetail({ slug }: { slug: string }) {
  const article = getArticle(slug)

  useEffect(() => {
    if (!article) return
    const title = `${article.title} | Alexander Perez`
    document.title = title
    const image = article.cover?.src ?? article.thumbnail?.src ?? '/og-image.png'
    const imageUrl = `${window.location.origin}${image}`
    setMeta('name', 'description', article.dek ?? '')
    setMeta('property', 'og:type', 'article')
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', article.dek ?? '')
    setMeta('property', 'og:url', window.location.href)
    setMeta('property', 'og:image', imageUrl)
    if (article.dateIso) setMeta('property', 'article:published_time', article.dateIso)
    setMeta('name', 'twitter:title', title)
    setMeta('name', 'twitter:description', article.dek ?? '')
    setMeta('name', 'twitter:image', imageUrl)
  }, [article])

  if (!article) {
    return (
      <main className="rail section" id="main">
        <div className="article">
          <h1 className="article-title">Article not found</h1>
          <p>
            That piece is not here. <a href="/articles.html">Back to articles</a>.
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="rail section" id="main">
      <article className="article">
        <p className="article-back">
          <a href="/articles.html">All articles</a>
        </p>
        <h1 className="article-title">{article.title}</h1>
        <p className="article-date">{article.dateLabel}</p>
        {article.dek ? <p className="article-dek">{article.dek}</p> : null}
        {article.cover ? (
          <figure>
            <img src={article.cover.src} alt={article.cover.alt} />
          </figure>
        ) : null}
        {article.body}
      </article>
    </main>
  )
}

function ArticlesPage() {
  const slug = new URLSearchParams(window.location.search).get('slug')

  useEffect(() => {
    if (!slug) {
      document.title = 'Articles | Alexander Perez'
    }
  }, [slug])

  return (
    <>
      <SiteHeader page="articles" />
      {slug ? <ArticleDetail slug={slug} /> : <ArticlesIndex />}
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ArticlesPage />
  </StrictMode>,
)
