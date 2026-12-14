import Container from './Container'
import Button from './Button'
import BlueprintBackground from './BlueprintBackground'
import TradingBlueprint from './TradingBlueprint'

/**
 * Homepage hero: positioning copy on the left, the signature
 * "Trading Blueprint" schematic on the right. Stacks on mobile
 * with the visual moving below the text.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line" aria-labelledby="hero-heading">
      <BlueprintBackground />

      {/* Atmospheric drafting details — decorative only */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden lg:block">
        <div className="absolute inset-y-16 left-5 w-px bg-line" />
        <div className="absolute left-[17px] top-1/3 h-10 w-[3px] rounded-full bg-gold/40" />
      </div>
      <p
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-8 hidden font-mono text-[10px] tracking-[0.2em] text-muted/40 md:block"
      >
        MB / BLUEPRINT · 001
      </p>

      <Container className="relative">
        <div className="grid items-center gap-14 py-16 sm:py-20 lg:min-h-[680px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
          {/* Copy column */}
          <div className="flex max-w-xl flex-col items-start">
            <p className="animate-fade-up flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <span aria-hidden="true" className="h-px w-7 bg-accent/70" />
              Trading Education, Built Around a Process
            </p>

            <h1
              id="hero-heading"
              className="animate-fade-up mt-5 text-[2.6rem] font-semibold leading-[1.06] sm:text-[3.5rem] lg:text-[4.35rem]"
              style={{ animationDelay: '80ms' }}
            >
              Build Your Trading
              <br />
              <span className="text-accent">Blueprint.</span>
            </h1>

            <p
              className="animate-fade-up mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
              style={{ animationDelay: '160ms' }}
            >
              Learn how to understand the market, manage risk, and develop a structured
              trading process — without relying on signals or shortcuts.
            </p>

            {/* Wire these to /courses and /free-education once routing exists */}
            <div
              className="animate-fade-up mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4"
              style={{ animationDelay: '240ms' }}
            >
              <Button size="lg" className="w-full sm:w-auto">
                Explore Courses
              </Button>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                Watch Free Lessons
              </Button>
            </div>

            <p
              className="animate-fade-up mt-7 text-sm text-muted/80"
              style={{ animationDelay: '320ms' }}
            >
              Structured education. Practical thinking. Disciplined execution.
            </p>
          </div>

          {/* Blueprint schematic — kept narrower than the copy so it never dominates */}
          <div
            className="animate-fade-up mx-auto w-full max-w-[420px] lg:mx-0 lg:max-w-[520px] lg:justify-self-end"
            style={{ animationDelay: '200ms' }}
          >
            <TradingBlueprint />
          </div>
        </div>
      </Container>
    </section>
  )
}
