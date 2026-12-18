import { Link } from 'react-router-dom'
import Container from './Container'
import Logo from './Logo'
import { NAV_LINKS, resolveNavHref, type NavItem } from '../config/navigation'
import { LEGAL_LINKS } from '../config/legal'

const CHANNEL_URL = 'https://www.youtube.com/@MarketBlueprints'
const WHATSAPP_NUMBER = '+91-9050969263'
const WHATSAPP_URL = 'https://wa.me/919050969263'

type FooterLink = NavItem

/*
 * "Learn" topics point at the Basic to Advance buying page, except the
 * learning journey, which still lives on the homepage.
 */
const LEARN_LINKS: FooterLink[] = [
  { label: 'Basic to Advance', path: '/courses/basic-to-advance' },
  { label: 'Trading Psychology', path: '/courses/basic-to-advance' },
  { label: 'Risk Management', path: '/courses/basic-to-advance' },
  { label: 'Learning Journey', path: '/', anchor: '#learning-journey' },
]

const DISCLAIMER =
  'Market Blueprints provides educational content for informational purposes only. Trading and investing involve risk, and no educational program can guarantee profits or eliminate the possibility of loss.'

const linkFocusRing =
  'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

const linkClasses = `text-sm text-muted transition-colors duration-200 hover:text-foreground ${linkFocusRing}`

function FooterLinkColumn({ heading, links }: { heading: string; links: FooterLink[] }) {
  return (
    <nav aria-label={`${heading} links`}>
      <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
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
    <footer id="contact" className="relative border-t border-line bg-ink">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-x-12">
          <div className="max-w-sm">
            <Link
              to="/"
              className={`inline-block ${linkFocusRing}`}
              aria-label="Market Blueprints home"
            >
              <Logo className="h-12" />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              Structured trading education for gold and crypto — focused on knowledge, risk
              management, and disciplined decision-making.
            </p>
          </div>

          <FooterLinkColumn heading="Explore" links={NAV_LINKS} />
          <FooterLinkColumn heading="Learn" links={LEARN_LINKS} />

          <nav aria-label="Connect links">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
              Connect
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Message Market Blueprints on WhatsApp at ${WHATSAPP_NUMBER} (opens in a new tab)`}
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
                    <path
                      d="M8 1.75a6.25 6.25 0 0 0-5.4 9.38L1.75 14.25l3.2-.82A6.25 6.25 0 1 0 8 1.75Z"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5.9 6.15c.15-.35.3-.36.45-.36h.35c.12 0 .28.05.35.32.1.32.4 1.1.43 1.18.04.08.02.18-.06.28l-.28.32c-.08.09-.08.2 0 .32.2.32.7.9 1.2 1.15.2.1.32.08.42-.02l.32-.32c.08-.08.18-.06.28-.02.28.12 1.05.5 1.15.62.1.12.08.4-.08.72-.16.32-.7.62-.98.66-.28.04-.5 0-.86-.12-.2-.06-1.55-.62-2.2-1.55-.42-.6-.7-1.15-.78-1.32-.16-.34-.16-1.02.08-1.48.12-.22.28-.4.28-.4Z"
                      fill="currentColor"
                    />
                  </svg>
                  WhatsApp {WHATSAPP_NUMBER}
                  <span aria-hidden="true" className="text-xs">
                    ↗
                  </span>
                </a>
              </li>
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
            </ul>
            <address className="mt-5 text-sm not-italic leading-relaxed text-muted">
              B-9/1344, Ground Floor
              <br />
              Vishnu Nagar
              <br />
              Yamunanagar, Haryana 135002
            </address>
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
