import './index.css'
import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { SiteHeader } from '@/components/SiteHeader'
import { articles, getArticle } from '@/data/articles'

function articleHref(slug: string) {
  return `/articles.html?slug=${encodeURIComponent(slug)}`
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
          {articles.map((article) => (
            <li key={article.slug}>
              <a className="article-list-link" href={articleHref(article.slug)}>
                <span className="article-list-date">{article.dateLabel}</span>
                <span className="article-list-title">{article.title}</span>
                {article.dek ? <span className="article-list-dek">{article.dek}</span> : null}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}

function ArticleDetail({ slug }: { slug: string }) {
  const article = getArticle(slug)

  useEffect(() => {
    if (!article) return
    document.title = `${article.title} | Alexander Perez`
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
