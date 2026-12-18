import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Container from './Container'
import Logo from './Logo'
import Button from './Button'
import { NAV_LINKS, LOGIN_LINK, resolveNavHref, type NavItem } from '../config/navigation'
import WebinarBanner from './WebinarBanner'

const linkFocusRing =
  'rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

export default function Navbar() {
  const { pathname, hash } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // Homepage section hashes decide the active link. Legal pages leave
  // the main nav unmarked so none of the section items look current.
  const isItemActive = (item: NavItem) => {
    if (item.path === '/courses' && pathname.startsWith('/courses')) return true
    if (pathname !== '/') return false
    if (item.anchor === '#top') return !hash || hash === '#top'
    return hash ? item.anchor === hash : false
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 64rem)')
    const onChange = () => {
      if (media.matches) setMenuOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const closeMenu = () => setMenuOpen(false)
  const solid = scrolled || menuOpen

  return (
    <header className="sticky top-0 z-50">
      <WebinarBanner />
      <div
        className={`border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          solid
            ? 'border-line bg-navy/90 shadow-[0_8px_30px_rgb(0_0_0/35%)] backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <Container>
          <nav
            className="flex h-[4.25rem] items-center justify-between gap-4 lg:h-[4.75rem]"
            aria-label="Main navigation"
          >
            <Link
              to="/"
              className={`shrink-0 ${linkFocusRing}`}
              aria-label="Market Blueprints home"
            >
              <Logo className="h-11 lg:h-12" compact />
            </Link>

            <ul className="hidden items-center gap-6 xl:gap-8 lg:flex">
              {NAV_LINKS.map((item) => {
                const isActive = isItemActive(item)
                return (
                  <li key={item.label}>
                    <Link
                      to={resolveNavHref(item)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative py-2 text-[13px] tracking-wide transition-colors duration-200 ${linkFocusRing} ${
                        isActive
                          ? 'font-medium text-foreground'
                          : 'text-muted hover:text-foreground'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-1 -bottom-0.5 h-px bg-accent"
                        />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>

            <div className="hidden items-center gap-3 lg:flex">
              <Button
                href={LOGIN_LINK.path}
                variant="ghost"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Login to the student portal (opens in a new tab)"
              >
                {LOGIN_LINK.label}
              </Button>
              <Button href="/#courses" size="md">
                Explore Courses
              </Button>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-btn border border-line text-foreground transition-colors duration-200 hover:border-line-strong hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                {menuOpen ? (
                  <path
                    d="M3 3l12 12M15 3L3 15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M2 4.5h14M2 9h14M2 13.5h14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </nav>
        </Container>
      </div>

      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={`grid overflow-hidden border-line bg-navy/95 transition-[grid-template-rows,opacity,visibility] duration-300 ease-out lg:hidden ${
          menuOpen ? 'visible grid-rows-[1fr] border-t opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <Container className="flex flex-col gap-1 py-4">
            {NAV_LINKS.map((item) => {
              const isActive = isItemActive(item)
              return (
                <Link
                  key={item.label}
                  to={resolveNavHref(item)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-btn px-3 py-3 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
                    isActive
                      ? 'bg-surface font-medium text-foreground'
                      : 'text-muted hover:bg-ink hover:text-foreground'
                  }`}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              )
            })}
            <div className="mt-3 flex flex-col gap-2 border-t border-line pt-4">
              <Button href="/#courses" className="w-full" onClick={closeMenu}>
                Explore Courses
              </Button>
              <Button
                href={LOGIN_LINK.path}
                variant="secondary"
                className="w-full"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Login to the student portal (opens in a new tab)"
                onClick={closeMenu}
              >
                {LOGIN_LINK.label}
              </Button>
            </div>
          </Container>
        </div>
      </div>
    </header>
  )
}
