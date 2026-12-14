import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Container from './Container'
import Logo from './Logo'
import Button from './Button'
import { NAV_LINKS, LOGIN_LINK, resolveNavHref, type NavItem } from '../config/navigation'

const linkFocusRing =
  'rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

export default function Navbar() {
  const { pathname, hash } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // Homepage section hashes decide the active link. Legal pages leave
  // the main nav unmarked so none of the section items look current.
  const isItemActive = (item: NavItem) => {
    if (pathname !== '/') return false
    if (item.anchor === '#top') return !hash || hash === '#top'
    return hash ? item.anchor === hash : false
  }

  // Track scroll position for the sticky background treatment.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu with Escape and return focus to the toggle.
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

  // Reset the mobile menu if the viewport grows to the desktop layout.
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
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
        solid
          ? 'border-line bg-navy/85 backdrop-blur-md'
          : 'border-white/6 bg-transparent'
      }`}
    >
      <Container>
        <nav
          className="flex h-16 items-center justify-between gap-4 lg:h-[76px]"
          aria-label="Main navigation"
        >
          <Link
            to="/"
            className={`shrink-0 ${linkFocusRing}`}
            aria-label="Market Blueprints home"
          >
            <Logo className="h-14 lg:h-16" />
          </Link>

          {/* Desktop navigation */}
          <ul className="hidden items-center gap-7 xl:gap-8 lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive = isItemActive(item)
              return (
                <li key={item.label}>
                  <Link
                    to={resolveNavHref(item)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-2 text-sm transition-colors duration-200 ${linkFocusRing} ${
                      isActive
                        ? 'font-medium text-foreground'
                        : 'text-muted hover:text-foreground'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 mx-auto h-0.5 w-4 rounded-full bg-accent"
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="hidden items-center gap-6 lg:flex">
            {/* Faint drafting-style divider between navigation and account action */}
            <span aria-hidden="true" className="h-5 w-px bg-line" />
            {/* Wire this to the /login route (or auth flow) once routing exists */}
            <Button variant="primary">{LOGIN_LINK.label}</Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-btn border border-line text-foreground transition-colors duration-200 hover:border-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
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

      {/* Mobile menu — animated collapse, kept out of the tab order when closed */}
      <div
        id="mobile-menu"
        inert={!menuOpen}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity,visibility] duration-300 ease-out lg:hidden ${
          menuOpen ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0 overflow-hidden border-t border-line">
          <Container className="flex flex-col gap-1 py-4">
            {NAV_LINKS.map((item) => {
              const isActive = isItemActive(item)
              return (
                <Link
                  key={item.label}
                  to={resolveNavHref(item)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-btn px-3 py-2.5 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent ${
                    isActive
                      ? 'bg-surface font-medium text-foreground'
                      : 'text-muted hover:bg-surface hover:text-foreground'
                  }`}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              )
            })}
            <div className="mt-3 border-t border-line pt-4">
              {/* Wire this to the /login route (or auth flow) once routing exists */}
              <Button variant="primary" className="w-full" onClick={closeMenu}>
                {LOGIN_LINK.label}
              </Button>
            </div>
          </Container>
        </div>
      </div>
    </header>
  )
}
