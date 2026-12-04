function ContactIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M3 8h8.2L8.1 4.9l.9-.9L14 8l-5 4-.9-.9L11.2 8H3z"
      />
    </svg>
  )
}

type Page = 'home' | 'articles' | 'work-history'

function sectionHref(page: Page, hash: string) {
  return page === 'home' ? hash : `/${hash}`
}

export function SiteHeader({ page }: { page: Page }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="rail nav">
        <nav className="nav-links" aria-label="Main">
          <a href={page === 'home' ? '#' : '/'} aria-current={page === 'home' ? 'page' : undefined}>
            Home
          </a>
          <a href={sectionHref(page, '#about')}>About</a>
          <a href={sectionHref(page, '#companies')}>Companies</a>
          <a href={sectionHref(page, '#testimonials')}>Testimonials</a>
          <a
            href="/work-history/"
            aria-current={page === 'work-history' ? 'page' : undefined}
          >
            Work history
          </a>
          <a href="/articles.html" aria-current={page === 'articles' ? 'page' : undefined}>
            Articles
          </a>
          <a href={sectionHref(page, '#contact')}>Contact</a>
        </nav>
        <a className="pill" href="mailto:alexanderlperez@gmail.com">
          Contact
          <ContactIcon />
        </a>
      </header>
    </>
  )
}
