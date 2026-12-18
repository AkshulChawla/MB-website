import Container from './Container'
import Button from './Button'
import BlueprintBackground from './BlueprintBackground'
import TradingBlueprint from './TradingBlueprint'

/**
 * Homepage hero. Positioning on the left, the trading-process panel on the right.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-heading">
      <BlueprintBackground />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-[28rem] w-[28rem] rounded-full opacity-80"
        style={{
          background:
            'radial-gradient(circle, rgb(255 140 0 / 10%) 0%, rgb(255 215 0 / 4%) 36%, transparent 68%)',
        }}
      />

      <Container className="relative">
        <div className="grid items-center gap-12 py-16 sm:py-20 lg:min-h-[640px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:py-24">
          <div className="flex max-w-xl flex-col items-start">
            <p className="animate-fade-up flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
              <span aria-hidden="true" className="h-px w-6 bg-gold/80" />
              Gold &amp; crypto education
            </p>

            <h1
              id="hero-heading"
              className="animate-fade-up mt-5 text-[2.65rem] font-semibold leading-[1.05] sm:text-6xl lg:text-[4.25rem]"
              style={{ animationDelay: '80ms' }}
            >
              Learn the markets.
              <br />
              <span className="text-accent">Build the process.</span>
            </h1>

            <p
              className="animate-fade-up mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
              style={{ animationDelay: '160ms' }}
            >
              Market Blueprints teaches gold and crypto with structure — market analysis,
              risk management, and disciplined execution — so you can trade independently,
              without signals or shortcuts.
            </p>

            <div
              className="animate-fade-up mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
              style={{ animationDelay: '240ms' }}
            >
              <Button href="/#courses" size="lg" className="w-full sm:w-auto">
                Explore Courses
              </Button>
              <Button href="/#free-education" variant="secondary" size="lg" className="w-full sm:w-auto">
                Watch Free Lessons
              </Button>
            </div>

            <p
              className="animate-fade-up mt-8 text-sm text-faint"
              style={{ animationDelay: '320ms' }}
            >
              For beginners, and for traders who want a process they can actually follow.
            </p>
          </div>

          <div
            className="animate-fade-up mx-auto w-full max-w-[520px] lg:mx-0 lg:justify-self-end"
            style={{ animationDelay: '200ms' }}
          >
            <TradingBlueprint />
          </div>
        </div>
      </Container>
    </section>
  )
}
