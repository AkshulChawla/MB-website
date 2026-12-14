import { useEffect, useRef, useState } from 'react'
import Container from './Container'
import SectionHeading from './SectionHeading'
import FAQItem from './FAQItem'

/** FAQ content. Answers are arrays of paragraphs. */
const FAQS = [
  {
    number: '01',
    question: 'Who is Market Blueprints for?',
    answer: [
      'Market Blueprints is primarily designed for people who are beginning their trading journey and want to develop a structured understanding of the markets, risk management, trading psychology, and the process behind making trading decisions.',
      'It can also be useful for traders who already have some experience but feel their approach lacks structure.',
    ],
  },
  {
    number: '02',
    question: 'Do I need previous trading experience?',
    answer: [
      'No.',
      'The learning path is designed to start with the foundations and gradually build toward more structured concepts. You do not need to already understand advanced trading terminology to begin.',
    ],
  },
  {
    number: '03',
    question: 'Will Market Blueprints provide trading signals?',
    answer: [
      'The primary focus of Market Blueprints is education, not signal dependency.',
      'The goal is to help you understand the reasoning behind trading decisions, develop your own process, and become more independent in the way you approach the market.',
    ],
  },
  {
    number: '04',
    question: 'How long will it take me to learn trading?',
    answer: [
      'There is no fixed timeline for learning trading.',
      'Our goal is to help you avoid unnecessary confusion and focus on the concepts and skills that matter instead of spending years jumping between random strategies and conflicting information.',
      'Your progress will depend on how consistently you study, practice, review, and apply what you learn.',
    ],
  },
  {
    number: '05',
    question: 'Can Market Blueprints guarantee that I will make money?',
    answer: [
      'No.',
      'Trading involves financial risk, and no course, strategy, educator, or system can guarantee profits.',
      'Market Blueprints focuses on education, process, risk management, and disciplined decision-making rather than promising financial outcomes.',
    ],
  },
  {
    number: '06',
    question: 'What will I learn inside the courses?',
    answer: [
      'The curriculum will cover areas such as trading foundations, market understanding, technical analysis, risk management, trading psychology, trade planning, execution, and review.',
      'The exact curriculum will depend on the course you choose.',
    ],
  },
  {
    number: '07',
    question: 'Can I learn from Market Blueprints for free?',
    answer: [
      'Yes.',
      'Market Blueprints provides free educational content through the YouTube channel.',
      'You can start with the free content to understand the teaching approach before deciding whether a structured course is right for you.',
    ],
  },
]

/**
 * "Frequently Asked Questions" — homepage section below the Learning Journey.
 * Two-column layout on desktop: sticky heading and supporting copy on the
 * left, single-open accordion on the right. Single column below lg.
 */
export default function FAQ() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [inView, setInView] = useState(false)
  const [openIndex, setOpenIndex] = useState<number | null>(0)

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
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden border-t border-line bg-surface/40"
    >
      {/* Drafting hairline on the left — alternates with the learning journey's right-edge detail */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden lg:block">
        <div className="absolute inset-y-16 left-5 w-px bg-line" />
        <div className="absolute left-[17px] top-1/4 h-10 w-[3px] rounded-full bg-accent/30" />
      </div>

      {/* Drawing-sheet annotation, continuing the page numbering */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-8 hidden font-mono text-[10px] tracking-[0.2em] text-muted/40 md:block"
      >
        MB / FAQ · 008
      </p>

      <Container className="relative">
        <div className="py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[38fr_62fr] lg:gap-16 xl:gap-20">
            {/* Heading column — sticky on desktop so it stays in view while browsing answers */}
            <div className="lg:self-start lg:sticky lg:top-24">
              <SectionHeading
                id="faq-heading"
                eyebrow="Frequently Asked Questions"
                title="Questions Before You Start?"
                description="A few things worth knowing before you begin your learning journey with Market Blueprints."
                className={reveal(0).className}
              />

              {/* Tiny geometric node — blueprint detail, decoration only */}
              <div
                aria-hidden="true"
                className={`mt-10 hidden items-center gap-3 lg:flex ${reveal(120).className}`}
                style={reveal(120).style}
              >
                <span className="h-1.5 w-1.5 rounded-full border border-accent/50" />
                <span className="h-px w-16 bg-line-strong" />
                <span className="font-mono text-[10px] tracking-[0.2em] text-muted/50">
                  07 QUESTIONS
                </span>
              </div>
            </div>

            {/* Accordion column */}
            <ul className="flex list-none flex-col gap-3">
              {FAQS.map((faq, index) => (
                <FAQItem
                  key={faq.number}
                  id={`faq-item-${faq.number}`}
                  number={faq.number}
                  question={faq.question}
                  answer={faq.answer}
                  open={openIndex === index}
                  onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                  {...reveal(80 + index * 60)}
                />
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}
