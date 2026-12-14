import { useEffect, useRef, useState } from 'react'
import Container from './Container'
import SectionHeading from './SectionHeading'
import DifferentiatorCard from './DifferentiatorCard'

/**
 * Minimal geometric icons for the four principles — abstract technical
 * symbols drawn in the blueprint language rather than trading clichés.
 * All are decorative; the wrapper marks them aria-hidden.
 */
const ICONS = {
  /** LEARN THE WHY — a small branching / analysis diagram. */
  branch: (
    <svg viewBox="0 0 32 32" fill="none" className="h-5 w-5" aria-hidden="true">
      <circle cx="16" cy="6.5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 9v5m0 0-8 6.5M16 14l8 6.5M16 14v8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="7" cy="23" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="25" cy="23" r="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="24.5" r="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  /** BUILD A SYSTEM — connected structural nodes. */
  system: (
    <svg viewBox="0 0 32 32" fill="none" className="h-5 w-5" aria-hidden="true">
      <path d="M10 8h12M8 10v12M24 10v12M10 24h12M11 11l3.5 3.5M21 11l-3.5 3.5M11 21l3.5-3.5M21 21l-3.5-3.5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="6" y="6" width="4" height="4" stroke="currentColor" strokeWidth="1.5" />
      <rect x="22" y="6" width="4" height="4" stroke="currentColor" strokeWidth="1.5" />
      <rect x="6" y="22" width="4" height="4" stroke="currentColor" strokeWidth="1.5" />
      <rect x="22" y="22" width="4" height="4" stroke="currentColor" strokeWidth="1.5" />
      <rect x="14.25" y="14.25" width="3.5" height="3.5" transform="rotate(45 16 16)" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  /** MANAGE RISK — a balanced geometric structure (beam on a fulcrum). */
  balance: (
    <svg viewBox="0 0 32 32" fill="none" className="h-5 w-5" aria-hidden="true">
      <path d="M6 13h20" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 13v5" stroke="currentColor" strokeWidth="1.5" />
      <rect x="4.5" y="7.5" width="4" height="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="25.5" cy="9.5" r="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 18l-4.5 7h9L16 18Z" stroke="currentColor" strokeWidth="1.5" className="text-gold/80" />
    </svg>
  ),
  /** TRADE WITH DISCIPLINE — a precise register / crosshair mark. */
  register: (
    <svg viewBox="0 0 32 32" fill="none" className="h-5 w-5" aria-hidden="true">
      <circle cx="16" cy="16" r="7.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 4.5v5M16 22.5v5M4.5 16h5M22.5 16h5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="1.75" fill="currentColor" />
    </svg>
  ),
}

/** The four principles central to the Market Blueprints brand. */
const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Learn the Why',
    description:
      'Understand the reasoning behind market movements instead of memorizing signals or blindly following entries.',
    icon: ICONS.branch,
  },
  {
    number: '02',
    title: 'Build a System',
    description: 'Develop a repeatable framework for analyzing, planning, and executing trades.',
    icon: ICONS.system,
  },
  {
    number: '03',
    title: 'Manage Risk',
    description: 'Learn to think about risk before thinking about returns.',
    icon: ICONS.balance,
  },
  {
    number: '04',
    title: 'Trade with Discipline',
    description: 'Build the mindset and habits needed to follow your process consistently.',
    icon: ICONS.register,
  },
]

const CTA_LABEL = 'Explore the Learning Path'
/** Future Courses page route — plain anchor for now, no router dependency. */
const CTA_HREF = '/courses'

const ctaClasses =
  'inline-flex h-11 items-center justify-center gap-2 rounded-btn border border-line-strong ' +
  'bg-surface px-5 text-sm font-medium text-foreground transition-colors duration-200 ' +
  'hover:border-accent/40 hover:bg-surface-raised focus-visible:outline-2 ' +
  'focus-visible:outline-offset-2 focus-visible:outline-accent'

/**
 * "Why Market Blueprints" — brand positioning section directly below Free
 * Education. Left column carries the editorial brand statement, right column
 * holds the four differentiator principles in a 2×2 grid.
 */
export default function WhyMarketBlueprints() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const reveal = (delayMs: number) => ({
    className: inView ? 'animate-fade-up' : '',
    style: inView && delayMs > 0 ? { animationDelay: `${delayMs}ms` } : undefined,
  })

  return (
    <section
      ref={sectionRef}
      id="why-market-blueprints"
      aria-labelledby="why-market-blueprints-heading"
      className="relative overflow-hidden border-t border-line"
    >
      {/* Drafting hairline on the right — alternates with free education's left-edge detail */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden lg:block">
        <div className="absolute inset-y-16 right-5 w-px bg-line" />
        <div className="absolute right-[17px] top-1/4 h-10 w-[3px] rounded-full bg-accent/30" />
      </div>

      {/* Drawing-sheet annotation, continuing the page numbering */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-8 hidden font-mono text-[10px] tracking-[0.2em] text-muted/40 md:block"
      >
        MB / WHY BLUEPRINTS · 005
      </p>

      <Container className="relative">
        <div className="py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[45fr_55fr] lg:gap-14 xl:gap-20">
            {/* Left — the brand statement */}
            <div className="flex flex-col">
              <SectionHeading
                id="why-market-blueprints-heading"
                eyebrow="Why Market Blueprints"
                title={
                  <>
                    Don&rsquo;t Follow Trades.
                    <br />
                    Build Your Process.
                  </>
                }
                description="Trading education should help you become more independent, not more dependent on someone else's signals."
                className={reveal(0).className}
              />
              <p
                className={`mt-4 max-w-2xl text-base leading-relaxed text-muted ${reveal(80).className}`}
                style={reveal(80).style}
              >
                At Market Blueprints, we focus on the knowledge, structure, risk management, and
                discipline needed to develop your own approach to the market.
              </p>

              {/* CTA — desktop position, at the foot of the statement column */}
              <div
                className={`mt-10 hidden lg:block ${reveal(200).className}`}
                style={reveal(200).style}
              >
                <a href={CTA_HREF} className={ctaClasses}>
                  {CTA_LABEL}
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            {/* Right — the four principles, framed by technical corner marks */}
            <div className="relative">
              <div aria-hidden="true" className="pointer-events-none absolute -inset-4 hidden lg:block">
                <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-accent/25" />
                <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-accent/25" />
                <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-accent/25" />
                <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-accent/25" />
              </div>
              {/* Register mark at the grid intersection */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-accent/30 sm:block"
              />

              <ul className="grid list-none grid-cols-1 gap-5 sm:grid-cols-2">
                {DIFFERENTIATORS.map((item, index) => (
                  <DifferentiatorCard key={item.number} {...item} {...reveal(160 + index * 90)} />
                ))}
              </ul>
            </div>
          </div>

          {/* CTA — mobile/tablet position, after the cards */}
          <div
            className={`mt-12 flex justify-center lg:hidden ${reveal(520).className}`}
            style={reveal(520).style}
          >
            <a href={CTA_HREF} className={ctaClasses}>
              {CTA_LABEL}
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <p
            className={`mt-12 text-xs text-muted/70 lg:mt-14 ${reveal(560).className}`}
            style={reveal(560).style}
          >
            Education focused on developing knowledge, process, and discipline.
          </p>
        </div>
      </Container>
    </section>
  )
}
