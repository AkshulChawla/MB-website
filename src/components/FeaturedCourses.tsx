import { useEffect, useRef, useState } from 'react'
import Container from './Container'
import SectionHeading from './SectionHeading'
import BlueprintBackground from './BlueprintBackground'
import Badge from './Badge'
import { FEATURED_COURSES } from '../data/courses'
import founderPortrait from '../assets/akshul-chawla.png'

/**
 * "Featured Course" — homepage preview of the course catalog, directly
 * below the Market Blueprint Method. There is currently one course
 * ("Basic to Advance", taught live), so it gets a single spotlight card
 * instead of a grid. When more courses exist, swap this back to a
 * multi-card grid using CourseCard.
 */
export default function FeaturedCourses() {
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

  const course = FEATURED_COURSES[0]

  // Split the title so the final word gets the gold highlight treatment
  // in the thumbnail (e.g. "Basic to" + "Advance").
  const titleWords = course.title.split(' ')
  const titleLead = titleWords.slice(0, -1).join(' ')
  const titleAccent = titleWords[titleWords.length - 1]

  // Evaluated at render time, so the thumbnail always shows the current year.
  const currentYear = new Date().getFullYear()

  return (
    <section
      ref={sectionRef}
      id="courses"
      aria-labelledby="courses-heading"
      className="relative overflow-hidden border-t border-line"
    >
      <BlueprintBackground className="opacity-70" />

      {/* Drafting hairline on the right — mirrors the hero's left-edge detail */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden lg:block">
        <div className="absolute inset-y-16 right-5 w-px bg-line" />
        <div className="absolute right-[17px] top-1/4 h-10 w-[3px] rounded-full bg-accent/30" />
      </div>

      {/* Drawing-sheet annotation, continuing the hero/method numbering */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-8 hidden font-mono text-[10px] tracking-[0.2em] text-muted/40 md:block"
      >
        MB / COURSES · 003
      </p>

      <Container className="relative">
        <div className="py-20 sm:py-24 lg:py-28">
          <SectionHeading
            id="courses-heading"
            eyebrow="Learn With Structure"
            title="Build Your Trading Foundation."
            description="One structured course, taught through live classes — designed to take you from the fundamentals of the markets to advanced trading concepts."
            className={reveal(0).className}
          />

          {/* Spotlight card for the single course */}
          <article
            className={`group relative mt-14 overflow-hidden rounded-card border border-accent/25 bg-surface transition-all duration-200 hover:-translate-y-1 hover:border-accent/45 md:mt-16 ${reveal(140).className}`}
            style={reveal(140).style}
          >
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              {/* Copy column */}
              <div className="flex flex-col items-start p-7 sm:p-10 lg:p-12">
                <div className="flex w-full flex-wrap items-center gap-3">
                  <span className="font-mono text-sm font-medium text-gold/80 transition-colors duration-200 group-hover:text-gold">
                    01
                  </span>
                  <span aria-hidden="true" className="hidden h-px flex-1 bg-line sm:block" />
                  <Badge tone="accent">{course.level}</Badge>
                  {course.liveClasses && <Badge tone="gold">Live Classes</Badge>}
                </div>

                <h3 className="mt-6 text-2xl font-semibold sm:text-3xl">{course.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                  {course.description}
                </p>

                <ul className="mt-8 grid w-full list-none grid-cols-1 gap-x-6 gap-y-3 border-t border-line pt-5 sm:grid-cols-2">
                  {course.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted"
                    >
                      <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 border border-accent/50" />
                      {topic}
                    </li>
                  ))}
                </ul>

                {/* Swap for <Link to={`/courses/${course.slug}`}> once React Router is added */}
                <a
                  href="#"
                  aria-label={`Explore course: ${course.title}`}
                  className="mt-9 inline-flex h-12 items-center gap-2 rounded-btn bg-accent px-7 text-base font-medium text-navy transition-colors duration-200 hover:bg-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  Explore Course
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </div>

              {/* Course thumbnail panel — founder portrait + course title, desktop only */}
              <div
                aria-hidden="true"
                className="relative hidden min-h-[420px] overflow-hidden border-l border-line lg:block"
              >
                {/* Backdrop darkens to black on the right so the portrait's background blends in */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(100deg, #0b1028 0%, #070a1c 38%, #000 62%)',
                  }}
                />

                {/* Blueprint grid overlay — fades out where the portrait sits */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgb(255 255 255 / 3%) 1px, transparent 1px),
                      linear-gradient(90deg, rgb(255 255 255 / 3%) 1px, transparent 1px)
                    `,
                    backgroundSize: '24px 24px',
                    maskImage: 'linear-gradient(90deg, black 40%, transparent 72%)',
                    WebkitMaskImage: 'linear-gradient(90deg, black 40%, transparent 72%)',
                  }}
                />

                {/* Cyan glow behind the portrait */}
                <div className="absolute -right-16 top-1/2 h-[85%] w-[45%] -translate-y-1/2 rounded-full bg-accent/15 blur-3xl transition-colors duration-300 group-hover:bg-accent/25" />

                {/* Founder portrait — flipped to face the course title, zoomed in,
                    edge masked so its black background dissolves into the panel.
                    The mask fades the right edge in local coordinates, which
                    becomes the left edge after the horizontal flip. */}
                <img
                  src={founderPortrait}
                  alt=""
                  className="absolute bottom-[-12%] right-0 h-[112%] w-auto max-w-none -scale-x-100 object-contain object-bottom"
                  style={{
                    maskImage: 'linear-gradient(90deg, black 68%, transparent 98%)',
                    WebkitMaskImage: 'linear-gradient(90deg, black 68%, transparent 98%)',
                  }}
                />

                {/* Course title block */}
                <div className="absolute inset-y-0 left-0 z-10 flex w-[58%] flex-col justify-center p-8 xl:p-10">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-accent/80">
                    Trading Course
                  </p>

                  <p className="mt-3 font-display text-[2.6rem] font-bold uppercase leading-none tracking-tight text-foreground xl:text-[3.25rem]">
                    {titleLead}
                  </p>

                  <p className="mt-2 font-display text-[2.6rem] font-bold uppercase leading-none tracking-tight text-gold xl:text-[3.25rem]">
                    {titleAccent}
                  </p>

                  {/* Dashed separator + current year, drafting-sheet style */}
                  <p className="mt-4 flex items-center gap-3">
                    <span className="block h-px w-12 border-t border-dashed border-accent/50" />
                    <span className="font-mono text-sm font-medium tracking-[0.35em] text-accent">
                      {currentYear}
                    </span>
                    <span className="block h-px w-12 border-t border-dashed border-accent/50" />
                  </p>

                  <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-btn border border-gold/40 bg-gold/10 px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    Market Blueprints
                  </span>
                </div>

                <p className="absolute bottom-4 left-8 z-10 font-mono text-[10px] tracking-[0.2em] text-muted/40 xl:left-10">
                  MB-C01 / LIVE
                </p>
              </div>
            </div>
          </article>
        </div>
      </Container>
    </section>
  )
}
