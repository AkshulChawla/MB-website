import { useEffect, useRef, useState } from 'react'
import Container from './Container'
import SectionHeading from './SectionHeading'
import BlueprintBackground from './BlueprintBackground'
import Badge from './Badge'
import Button from './Button'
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

  return (
    <section
      ref={sectionRef}
      id="courses"
      aria-labelledby="courses-heading"
      className="relative overflow-hidden border-t border-line"
    >
      <BlueprintBackground className="opacity-70" />

      <Container className="relative">
        <div className="py-20 sm:py-24 lg:py-28">
          <SectionHeading
            id="courses-heading"
            eyebrow="Courses & mentorship"
            title="One course. Taught live."
            description="Basic to Advance is taught through live classes — from how markets move, through price action, risk, and trading psychology."
            className={reveal(0).className}
          />

          {/* Spotlight card for the single course */}
          <article
            className={`group relative mt-14 overflow-hidden rounded-card border border-line bg-surface transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-line-strong md:mt-16 ${reveal(140).className}`}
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
                {course.price != null && (
                  <p className="mt-3 font-display text-3xl font-bold tracking-normal text-foreground sm:text-4xl">
                    <span className="sr-only">Course fee </span>
                    ₹ {course.price.toLocaleString('en-IN')}
                  </p>
                )}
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

                <Button href={course.path ?? '/courses/basic-to-advance'} size="lg" className="mt-9">
                  Become a student
                </Button>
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
                      'linear-gradient(100deg, #171717 0%, #111111 42%, #080808 70%)',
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
                <div className="absolute -right-16 top-1/2 h-[70%] w-[40%] -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />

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

                  <p className="mt-4 flex items-center gap-3">
                    <span className="block h-px w-8 border-t border-dashed border-accent/50" />
                    <span className="font-mono text-xs font-medium tracking-[0.18em] text-accent">
                      January 2027
                    </span>
                    <span className="block h-px w-8 border-t border-dashed border-accent/50" />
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
