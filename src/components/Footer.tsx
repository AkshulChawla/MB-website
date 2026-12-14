import { Link } from 'react-router-dom'
import Container from './Container'
import Logo from './Logo'
import { NAV_LINKS, resolveNavHref, type NavItem } from '../config/navigation'
import { LEGAL_LINKS } from '../config/legal'

const CHANNEL_URL = 'https://www.youtube.com/@MarketBlueprints'

type FooterLink = NavItem

/*
 * "Learn" topics will eventually link to course/detail pages. Until those
 * routes exist, each item points at the homepage section that covers it.
 */
const LEARN_LINKS: FooterLink[] = [
  { label: 'Trading Foundations', path: '/courses', anchor: '#courses' },
  { label: 'Trading Psychology', path: '/courses', anchor: '#courses' },
  { label: 'Risk Management', path: '/courses', anchor: '#courses' },
  { label: 'Learning Journey', path: '/', anchor: '#learning-journey' },
]

const DISCLAIMER =
  'Market Blueprints provides educational content for informational purposes only. Trading and investing involve risk, and no educational program can guarantee profits or eliminate the possibility of loss.'

const linkFocusRing =
  'rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

const linkClasses = `text-sm text-muted transition-colors duration-200 hover:text-foreground ${linkFocusRing}`

function FooterLinkColumn({ heading, links }: { heading: string; links: FooterLink[] }) {
  return (
    <nav aria-label={`${heading} links`}>
      <h3 className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
        {/* Tiny drafting tick — the footer's one blueprint detail per column */}
        <span aria-hidden="true" className="h-px w-3 bg-accent/50" />
        {heading}
      </h3>
      <ul className="mt-4 flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link to={resolveNavHref(link)} className={linkClasses}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/**
 * Site footer — brand reinforcement, navigation, legal links, and the
 * education disclaimer. Intentionally quieter than the Hero: flat dark
 * surface, thin dividers, one faint drafting detail per column heading.
 */
export default function Footer() {
  // `id="contact"` — the Connect column is the site's contact point until a
  // dedicated /contact page exists, so "Contact" links anchor here.
  return (
    <footer id="contact" className="relative border-t border-line bg-surface">
      {/* Drawing-sheet annotation, continuing the homepage numbering */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-6 hidden font-mono text-[10px] tracking-[0.2em] text-muted/40 md:block"
      >
        MB / FOOTER · 010
      </p>

      <Container className="py-14 lg:py-16">
        {/* Main columns: 1 on mobile, 2 on tablet, 4 on desktop; brand first */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-x-12">
          {/* Column 1 — Brand */}
          <div className="max-w-xs">
            <Link
              to="/"
              className={`inline-block ${linkFocusRing}`}
              aria-label="Market Blueprints home"
            >
              <Logo className="h-12" />
            </Link>
            <p className="mt-4 text-sm font-medium tracking-wide text-foreground">
              Learn. Plan. Execute.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Structured trading education focused on knowledge, process, risk management, and
              disciplined decision-making.
            </p>
          </div>

          {/* Column 2 — Explore (mirrors the main navigation routes) */}
          <FooterLinkColumn heading="Explore" links={NAV_LINKS} />

          {/* Column 3 — Learn */}
          <FooterLinkColumn heading="Learn" links={LEARN_LINKS} />

          {/* Column 4 — Connect. No email is rendered until a real address is supplied. */}
          <nav aria-label="Connect links">
            <h3 className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
              <span aria-hidden="true" className="h-px w-3 bg-accent/50" />
              Connect
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <a
                  href={CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Market Blueprints on YouTube (opens in a new tab)"
                  className={`inline-flex items-center gap-2 ${linkClasses}`}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <rect
                      x="1"
                      y="3"
                      width="14"
                      height="10"
                      rx="2.5"
                      stroke="currentColor"
                      strokeWidth="1.25"
                    />
                    <path d="M6.75 6.25v3.5L9.75 8l-3-1.75Z" fill="currentColor" />
                  </svg>
                  YouTube
                  <span aria-hidden="true" className="text-xs">
                    ↗
                  </span>
                </a>
              </li>
              <li>
                <Link to="/#contact" className={linkClasses}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Bottom bar — divider, disclaimer, then legal links + copyright */}
        <div className="mt-12 border-t border-line pt-6">
          <p className="text-xs leading-relaxed text-muted/80">{DISCLAIMER}</p>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted">
              © {new Date().getFullYear()} Market Blueprints. All rights reserved.
            </p>
            <nav aria-label="Legal links">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className={`text-xs text-muted transition-colors duration-200 hover:text-foreground ${linkFocusRing}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </Container>
    </footer>
  )
}
