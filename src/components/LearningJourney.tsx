import { useEffect, useRef, useState } from 'react'
import Container from './Container'
import SectionHeading from './SectionHeading'
import BlueprintBackground from './BlueprintBackground'
import Button from './Button'
import LearningStage from './LearningStage'

/** The five stages of the Market Blueprints learning journey. */
const STAGES = [
  {
    number: '01',
    title: 'Build the Foundation',
    lead: 'Start with the fundamentals.',
    description:
      'Understand how markets work, price movement, basic chart reading, and the concepts every beginner should know before moving into advanced strategies.',
  },
  {
    number: '02',
    title: 'Understand the Process',
    lead: 'Learn how to think about a trade.',
    description:
      'Study market context, setups, planning, entries, exits, and the reasoning behind trading decisions.',
  },
  {
    number: '03',
    title: 'Manage Risk',
    lead: 'Learn to protect your capital.',
    description:
      'Understand risk management, position sizing, trade management, and why risk should be considered before returns.',
  },
  {
    number: '04',
    title: 'Practice & Review',
    lead: 'Turn knowledge into a process.',
    description:
      'Study examples, practice your analysis, review your decisions, and identify where your thinking can improve.',
  },
  {
    number: '05',
    title: 'Build Your Own Blueprint',
    lead: 'Develop your own structured approach.',
    description:
      'The goal is not to depend on someone else\u2019s signals forever. The goal is to develop a process you understand and can continue improving.',
  },
]

/**
 * "Your Learning Journey" — homepage section below Meet the Founder.
 * A blueprint-style learning-path timeline: vertical on mobile, two rows
 * (3 + 2) on tablet, and a horizontal zig-zag on desktop where cards
 * alternate above and below a central cyan progression line.
 */
export default function LearningJourney() {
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
      id="learning-journey"
      aria-labelledby="learning-journey-heading"
      className="relative overflow-hidden border-t border-line"
    >
      <BlueprintBackground />

      {/* Drafting hairline on the right — alternates with the founder section's left-edge detail */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden lg:block">
        <div className="absolute inset-y-16 right-5 w-px bg-line" />
        <div className="absolute right-[17px] top-1/3 h-10 w-[3px] rounded-full bg-accent/30" />
      </div>

      {/* Drawing-sheet annotation, continuing the page numbering */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-8 hidden font-mono text-[10px] tracking-[0.2em] text-muted/40 md:block"
      >
        MB / LEARNING JOURNEY · 007
      </p>

      <Container className="relative">
        <div className="py-20 sm:py-24 lg:py-28">
          <SectionHeading
            id="learning-journey-heading"
            eyebrow="Your Learning Journey"
            title={
              <>
                From Confused Beginner
                <br />
                to Structured Trader.
              </>
            }
            description="Trading can feel overwhelming when you're trying to learn everything at once."
            className={reveal(0).className}
          />
          <p
            className={`mt-4 max-w-2xl text-base leading-relaxed text-muted ${reveal(80).className}`}
            style={reveal(80).style}
          >
            Market Blueprints is designed to give you a clearer path — helping you build your
            understanding step by step instead of jumping from one strategy or opinion to another.
          </p>

          {/* Learning-path timeline */}
          <div className="mt-14 md:mt-16">
            <p
              aria-hidden="true"
              className="mb-5 hidden justify-end font-mono text-[10px] uppercase tracking-[0.2em] text-muted/50 lg:flex"
            >
              Learning Path / 01 → 05
            </p>

            <ol className="flex list-none flex-col gap-9 md:grid md:grid-cols-3 md:gap-x-5 md:gap-y-14 lg:grid-cols-5 lg:grid-rows-[auto_5rem_auto] lg:gap-y-0">
              {STAGES.map((stage, index) => (
                <LearningStage
                  key={stage.number}
                  {...stage}
                  index={index}
                  total={STAGES.length}
                  {...reveal(160 + index * 90)}
                />
              ))}
            </ol>
          </div>

          {/* Core reminder — framed drafting-sheet statement */}
          <div
            className={`relative mx-auto mt-16 max-w-xl rounded-card border border-line bg-surface px-6 py-7 text-center sm:px-10 lg:mt-20 ${reveal(640).className}`}
            style={reveal(640).style}
          >
            <span aria-hidden="true" className="absolute left-3 top-3 h-3.5 w-3.5 border-l border-t border-accent/30" />
            <span aria-hidden="true" className="absolute right-3 top-3 h-3.5 w-3.5 border-r border-t border-accent/30" />
            <span aria-hidden="true" className="absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l border-accent/30" />
            <span aria-hidden="true" className="absolute bottom-3 right-3 h-3.5 w-3.5 border-b border-r border-accent/30" />
            <p className="font-display text-xl font-medium leading-snug tracking-tight text-foreground sm:text-2xl">
              You don&rsquo;t need to learn everything at once.
              <br />
              <span className="text-accent">
                You need to learn the right things in the right order.
              </span>
            </p>
          </div>

          {/* Wire to /courses once routing exists */}
          <div
            className={`mt-10 flex justify-center ${reveal(720).className}`}
            style={reveal(720).style}
          >
            <Button size="lg">Start Your Learning Journey</Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
