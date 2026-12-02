import { useEffect } from 'react'
import { SiteHeader } from '@/components/SiteHeader'
import { TeachesWord } from '@/components/TeachesWord'
import { articles } from '@/data/articles'
import { companies } from '@/data/companies'
import { testimonials } from '@/data/testimonials'

const latestArticle = articles.reduce((latest, article) =>
  article.dateIso > latest.dateIso ? article : latest,
)

const latestHref = `/articles.html?slug=${encodeURIComponent(latestArticle.slug)}`

export default function App() {
  // The page is client-rendered, so the browser's native hash scroll runs before the sections exist.
  useEffect(() => {
    if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView()
  }, [])

  return (
    <>
      <SiteHeader page="home" />

      <main id="main">
        <section className="rail hero">
          <div className="hero-grid">
            <div>
              <h1 className="h1">
                <span className="mark">Full-stack</span>{' '}
                <span className="mute">engineer.</span>{' '}
                <span className="mark">AI-enabled</span>{' '}
                <span className="mute">and</span> <TeachesWord text="real-world" />{' '}
                <span className="mute">experienced.</span>
              </h1>
              <p className="lede">
                Empathetic and end-user oriented. 15+ years shipping products and owning development, end-to-end.
              </p>
            </div>
            <div className="portrait">
              <img
                src="/photos/alex-perez-circle.png"
                alt="Alexander Perez"
                width={480}
                height={480}
              />
            </div>
          </div>
        </section>

        <section className="rail section" id="about">
          <div className="bio-grid">
            <p className="section-label">Info</p>
            <p className="prose">
              I'm Alex Perez, based in Denver. I've launched startups, delivered a
              $2.5M government contract, and broken DeFi systems for a living. The
              through-line is translation: what the tools actually do, in language
              that sticks for HR, Ops, and L&D teams - never instead of them.
            </p>
          </div>
        </section>

        <section className="rail section" id="companies">
          <div className="section-head">
            <p className="section-label">Companies</p>
            <p className="prose">
              Places I've shipped - engineering, security research, and founding
              work.
            </p>
          </div>
          <ul className="logos">
            {companies.map((c) => (
              <li key={c.name}>
                <a href={c.href} aria-label={c.name}>
                  <img src={c.src} alt="" width={200} height={200} />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="rail section" id="testimonials">
          <div className="section-head">
            <p className="section-label">Testimonials</p>
          </div>
          <ul className="testimonials">
            {testimonials.map((t) => (
              <li key={t.name}>
                <figure>
                  <blockquote>
                    <p>{t.quote}</p>
                  </blockquote>
                  <div className="testimonial-head">
                    <img src={t.photo.src} alt={t.photo.alt} width={52} height={52} />
                    <div className="testimonial-meta">
                      <span className="testimonial-name">{t.name}</span>
                      {t.role ? <span className="testimonial-role">{t.role}</span> : null}
                      {t.relation ? <span className="testimonial-relation">{t.relation}</span> : null}
                    </div>
                  </div>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section className="rail section" id="writing">
          <div className="section-head writing-head">
            <p className="section-label">Writing</p>
            <div className="writing-copy">
              <p className="prose">
                Notes on products, craft, and the systems underneath them.{' '}
                <a href="/articles.html">Read the articles</a>.
              </p>
              <div className="writing-feature">
                <ul className="article-list home-latest">
                  <li>
                    <a className="article-list-link" href={latestHref}>
                      <span className="article-list-date">{latestArticle.dateLabel}</span>
                      <span className="article-list-title">{latestArticle.title}</span>
                      {latestArticle.dek ? (
                        <span className="article-list-dek">{latestArticle.dek}</span>
                      ) : null}
                    </a>
                  </li>
                </ul>
                <a className="writing-more" href="/articles.html">
                  Read more
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="contact-band" id="contact">
          <div className="rail">
            <h2 className="contact-h2">Connect, collaborate, or just say hello</h2>
            <a className="mail" href="mailto:alexanderlperez@gmail.com">
              alexanderlperez@gmail.com
            </a>
          </div>
        </footer>
      </main>
    </>
  )
}
