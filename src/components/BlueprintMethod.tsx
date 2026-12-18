import { useEffect, useRef, useState } from 'react'
import Container from './Container'
import SectionHeading from './SectionHeading'
import BlueprintBackground from './BlueprintBackground'
import MethodStep from './MethodStep'

const STEPS = [
  {
    number: '01',
    title: 'Understand',
    description:
      'Learn how markets move and develop the ability to read price with context rather than chasing every move.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Define your setup, entry, risk, and exit before you put capital at risk.',
  },
  {
    number: '03',
    title: 'Execute',
    description:
      'Follow your plan with discipline instead of making decisions based on fear, greed, or impulse.',
  },
  {
    number: '04',
    title: 'Review',
    description: 'Study your trades, identify patterns, and continuously improve your process.',
  },
]

/**
 * "The Market Blueprint Method" — the four-step process section that sits
 * directly below the hero. Steps are connected by a blueprint-style
 * progression line: horizontal on md+, vertical on mobile.
 * Content reveals once when the section scrolls into view.
 */
export default function BlueprintMethod() {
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

  // One-shot reveal: elements stay in place until the section enters the
  // viewport, then play the same fade-up used by the hero.
  const reveal = (delayMs: number) => ({
    className: inView ? 'animate-fade-up' : '',
    style: inView && delayMs > 0 ? { animationDelay: `${delayMs}ms` } : undefined,
  })

  return (
    <section
      ref={sectionRef}
      id="method"
      aria-labelledby="method-heading"
      className="relative overflow-hidden"
    >
      <BlueprintBackground />

      <Container className="relative">
        <div className="py-20 sm:py-24 lg:py-28">
          <SectionHeading
            id="method-heading"
            eyebrow="The Market Blueprint Method"
            title="Trading is a process, not a prediction."
            description="We help traders develop a structured approach to the markets — from understanding price action and managing risk to planning, executing, and reviewing every trade."
            className={reveal(0).className}
          />

          <div className="mt-14 md:mt-16">
            <ol className="flex list-none flex-col gap-9 md:grid md:grid-cols-4 md:gap-4 lg:gap-6">
              {STEPS.map((step, index) => (
                <MethodStep
                  key={step.number}
                  {...step}
                  gold={index === STEPS.length - 1}
                  connectsToGold={index === STEPS.length - 2}
                  isFirst={index === 0}
                  isLast={index === STEPS.length - 1}
                  {...reveal(120 + index * 90)}
                />
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  )
}
