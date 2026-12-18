import Container from '../components/Container'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import Card from '../components/Card'
import Badge from '../components/Badge'
import Input from '../components/Input'
import BlueprintBackground from '../components/BlueprintBackground'
import CourseCard from '../components/CourseCard'
import VideoCard from '../components/VideoCard'

/**
 * Temporary internal page that exercises the Market Blueprints design system.
 * Remove once the real pages are built.
 */

const SWATCHES = [
  { name: 'Background', className: 'bg-navy border border-line', value: '#080808' },
  { name: 'Secondary', className: 'bg-ink border border-line', value: '#111111' },
  { name: 'Card', className: 'bg-surface border border-line', value: '#171717' },
  { name: 'Elevated', className: 'bg-surface-raised border border-line', value: '#202020' },
  { name: 'Gold', className: 'bg-accent', value: '#FFD700' },
  { name: 'Amber', className: 'bg-gold', value: '#F5A623' },
  { name: 'Primary text', className: 'bg-foreground', value: '#FFFFFF' },
  { name: 'Secondary text', className: 'bg-muted', value: '#B8B8B8' },
]

function DemoSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-12 lg:py-16">
      <Container>
        <p className="mb-8 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          {label}
        </p>
        {children}
      </Container>
    </section>
  )
}

export default function StyleGuide() {
  return (
    <main>
      {/* Hero-style intro with the blueprint grid */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <BlueprintBackground />
        <Container className="relative">
          <div className="animate-fade-up flex max-w-2xl flex-col items-start gap-5">
            <Badge tone="accent">Design System Preview</Badge>
            <h1 className="text-4xl font-semibold sm:text-5xl lg:text-6xl">
              Market Blueprints
            </h1>
            <p className="text-lg text-muted">
              Learn. Plan. Execute. — a temporary page that demonstrates the global
              design language before the real pages are built.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button>Explore Courses</Button>
              <Button variant="secondary">Watch Free Lessons</Button>
            </div>
          </div>
        </Container>
      </section>

      <DemoSection label="Colors">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {SWATCHES.map((swatch) => (
            <div key={swatch.name}>
              <div className={`h-16 rounded-card ${swatch.className}`} />
              <p className="mt-2 text-sm font-medium text-foreground">{swatch.name}</p>
              <p className="text-xs text-muted">{swatch.value}</p>
            </div>
          ))}
        </div>
      </DemoSection>

      <DemoSection label="Typography">
        <div className="flex flex-col gap-5">
          <h1 className="text-4xl font-semibold sm:text-5xl">Heading One — Space Grotesk</h1>
          <h2 className="text-3xl font-semibold sm:text-4xl">Heading Two</h2>
          <h3 className="text-2xl font-semibold">Heading Three</h3>
          <h4 className="text-xl font-semibold">Heading Four</h4>
          <p className="max-w-2xl text-base leading-relaxed text-foreground">
            Body text uses Inter. Trading is a craft built on structure and repetition — a
            written plan, defined risk, and honest review. This paragraph shows default
            body sizing, line height and the primary text color.
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-muted">
            Secondary text is used for supporting copy, captions and metadata. It sits
            quietly beneath primary content without competing for attention.
          </p>
        </div>
      </DemoSection>

      <DemoSection label="Buttons">
        <div className="flex flex-wrap items-center gap-4">
          <Button>Primary CTA</Button>
          <Button variant="secondary">Secondary CTA</Button>
          <Button variant="ghost">Ghost</Button>
          <Button size="lg">Primary Large</Button>
          <Button disabled>Disabled</Button>
        </div>
      </DemoSection>

      <DemoSection label="Badges">
        <div className="flex flex-wrap items-center gap-3">
          <Badge>Neutral</Badge>
          <Badge tone="accent">Cyan Accent</Badge>
          <Badge tone="gold">Gold — Premium</Badge>
        </div>
      </DemoSection>

      <DemoSection label="Section Heading">
        <SectionHeading
          eyebrow="Structured Learning"
          title="A curriculum built like a blueprint"
          description="Every module builds on the last — from market foundations to a complete, repeatable trading process."
        />
      </DemoSection>

      <DemoSection label="Cards & Surfaces">
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <h3 className="text-lg font-semibold">Static Card</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Dark surface (#0B1028) with the standard subtle border. Used for
              informational content.
            </p>
          </Card>
          <Card interactive>
            <h3 className="text-lg font-semibold">Interactive Card</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Hover to see the cyan border accent and slight lift used on clickable
              cards.
            </p>
          </Card>
          <Card className="shadow-glow">
            <h3 className="text-lg font-semibold">
              Hero Card <span className="text-gold">★</span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              The subtle cyan glow shadow — reserved for a single hero-level element per
              view, with gold as a sparing premium mark.
            </p>
          </Card>
        </div>
      </DemoSection>

      <DemoSection label="Inputs">
        <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
          <Input label="Full name" placeholder="Jane Trader" />
          <Input
            label="Email address"
            type="email"
            placeholder="you@example.com"
            hint="We never share your email."
          />
        </div>
      </DemoSection>

      <DemoSection label="Course Card">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <CourseCard
            number="01"
            title="Market Foundations"
            description="Understand how markets actually work — structure, liquidity and the mechanics behind price."
            level="Beginner"
            topics={['Market Basics', 'Candlesticks', 'Structure']}
            motif="structure"
            featured
          />
          <CourseCard
            number="02"
            title="The Trading Blueprint"
            description="Build a complete, rule-based trading process from analysis to execution and review."
            level="Intermediate"
            topics={['Planning', 'Execution', 'Review']}
            motif="balance"
          />
          <CourseCard
            number="03"
            title="Risk & Psychology"
            description="Position sizing, drawdown management and the discipline systems professionals rely on."
            level="All Levels"
            topics={['Risk', 'Position Sizing', 'Discipline']}
            motif="grid"
          />
        </div>
      </DemoSection>

      <DemoSection label="Video Card">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <VideoCard
            title="How to build a trading plan from scratch"
            duration="18:42"
            topic="Process"
          />
          <VideoCard
            title="Why most traders skip the review stage"
            duration="12:05"
            topic="Discipline"
          />
          <VideoCard
            title="Reading market structure without indicators"
            duration="21:30"
            topic="Foundations"
          />
        </div>
      </DemoSection>
    </main>
  )
}
