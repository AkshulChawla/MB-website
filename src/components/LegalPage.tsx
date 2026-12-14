import { useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Container from './Container'
import BlueprintBackground from './BlueprintBackground'
import { LEGAL_LINKS, LEGAL_UPDATED, type LegalPath } from '../config/legal'

export type LegalBlock =
  | { type: 'paragraphs'; children: ReactNode[] }
  | { type: 'list'; items: ReactNode[] }
  | { type: 'steps'; items: { title: string; body: string }[] }
  | { type: 'callout'; tone?: 'accent' | 'gold'; title: string; body: ReactNode }

export type LegalSection = {
  id: string
  number: string
  title: string
  blocks: LegalBlock[]
}

type LegalPageProps = {
  path: LegalPath
  title: string
  eyebrow: string
  description: string
  sheetLabel: string
  sections: LegalSection[]
  /** Optional notice rendered above the section list. */
  banner?: { tone?: 'accent' | 'gold'; title: string; body: string }
}

const linkFocusRing =
  'rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

const calloutTone = {
  accent: {
    bar: 'bg-accent/50',
    border: 'border-line',
  },
  gold: {
    bar: 'bg-gold/60',
    border: 'border-gold/25',
  },
}

function Callout({
  tone = 'accent',
  title,
  body,
}: {
  tone?: 'accent' | 'gold'
  title: string
  body: ReactNode
}) {
  const colors = calloutTone[tone]
  return (
    <div className={`relative rounded-card border bg-surface p-6 sm:p-7 ${colors.border}`}>
      <span aria-hidden="true" className={`absolute inset-y-5 left-0 w-[3px] rounded-full ${colors.bar}`} />
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <div className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{body}</div>
    </div>
  )
}

function SectionBlocks({ blocks }: { blocks: LegalBlock[] }) {
  return (
    <div className="mt-5 flex flex-col gap-5">
      {blocks.map((block, index) => {
        if (block.type === 'paragraphs') {
          return (
            <div key={index} className="flex flex-col gap-4 text-sm leading-relaxed text-muted sm:text-base">
              {block.children.map((child, childIndex) => (
                <p key={childIndex}>{child}</p>
              ))}
            </div>
          )
        }

        if (block.type === 'list') {
          return (
            <ul key={index} className="flex flex-col gap-2.5">
              {block.items.map((item, itemIndex) => (
                <li
                  key={itemIndex}
                  className="flex gap-3 text-sm leading-relaxed text-muted sm:text-base"
                >
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )
        }

        if (block.type === 'steps') {
          return (
            <ol key={index} className="flex flex-col gap-3">
              {block.items.map((step, stepIndex) => (
                <li
                  key={step.title}
                  className="flex gap-4 rounded-card border border-line bg-navy/40 px-4 py-4 sm:px-5"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-mono text-xs tracking-[0.15em] text-accent"
                  >
                    {String(stepIndex + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="font-display text-base font-medium text-foreground">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          )
        }

        return (
          <Callout
            key={index}
            tone={block.tone}
            title={block.title}
            body={block.body}
          />
        )
      })}
    </div>
  )
}

/**
 * Shared layout for Privacy, Terms, and Risk Disclaimer — homepage
 * drafting language, sticky contents on desktop, numbered sections.
 */
export default function LegalPage({
  path,
  title,
  eyebrow,
  description,
  sheetLabel,
  sections,
  banner,
}: LegalPageProps) {
  useEffect(() => {
    const previous = document.title
    document.title = `${title} — Market Blueprints`
    return () => {
      document.title = previous
    }
  }, [title])

  return (
    <main>
      <section className="relative overflow-hidden border-b border-line" aria-labelledby="legal-heading">
        <BlueprintBackground />

        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden lg:block">
          <div className="absolute inset-y-16 left-5 w-px bg-line" />
          <div className="absolute left-[17px] top-1/3 h-10 w-[3px] rounded-full bg-accent/30" />
        </div>
        <p
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 right-8 hidden font-mono text-[10px] tracking-[0.2em] text-muted/40 md:block"
        >
          {sheetLabel}
        </p>

        <Container className="relative">
          <div className="animate-fade-up max-w-3xl py-16 sm:py-20 lg:py-24">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <span aria-hidden="true" className="h-px w-7 bg-accent/70" />
              {eyebrow}
            </p>
            <h1
              id="legal-heading"
              className="mt-5 text-[2.4rem] font-semibold leading-[1.08] sm:text-5xl lg:text-[3.5rem]"
            >
              {title}
            </h1>
            <p className="mt-3 font-mono text-xs tracking-[0.12em] text-muted/80">
              Last updated {LEGAL_UPDATED}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>

            <nav aria-label="Other legal pages" className="mt-8 flex flex-wrap gap-2">
              {LEGAL_LINKS.map((link) => {
                const current = link.path === path
                return current ? (
                  <span
                    key={link.path}
                    className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
                  >
                    {link.label}
                  </span>
                ) : (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`rounded-full border border-line px-3 py-1 text-xs font-medium text-muted transition-colors duration-200 hover:border-line-strong hover:text-foreground ${linkFocusRing}`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden border-t border-line bg-surface/40">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden lg:block">
          <div className="absolute inset-y-16 left-5 w-px bg-line" />
          <div className="absolute left-[17px] top-1/4 h-10 w-[3px] rounded-full bg-gold/40" />
        </div>

        <Container className="relative">
          <div className="py-16 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16 xl:gap-20">
              <aside className="lg:sticky lg:top-24 lg:self-start">
                <p className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
                  <span aria-hidden="true" className="h-px w-3 bg-accent/50" />
                  On this page
                </p>
                <nav aria-label="Page sections">
                  <ol className="mt-4 flex flex-col gap-2">
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className={`group flex items-baseline gap-3 text-sm text-muted transition-colors duration-200 hover:text-foreground ${linkFocusRing}`}
                        >
                          <span className="font-mono text-[10px] tracking-[0.14em] text-muted/60 group-hover:text-accent">
                            {section.number}
                          </span>
                          <span>{section.title}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </aside>

              <div className="flex min-w-0 flex-col gap-12">
                {banner && (
                  <Callout tone={banner.tone} title={banner.title} body={banner.body} />
                )}

                {sections.map((section) => (
                  <article
                    key={section.id}
                    id={section.id}
                    data-legal-section=""
                    className="scroll-mt-24"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs tracking-[0.15em] text-accent">
                        {section.number}
                      </span>
                      <h2 className="text-xl font-semibold sm:text-2xl">{section.title}</h2>
                    </div>
                    <SectionBlocks blocks={section.blocks} />
                  </article>
                ))}

                <p className="border-t border-line pt-8 text-sm text-muted">
                  Questions about these documents? Use the{' '}
                  <Link
                    to="/#contact"
                    className={`text-foreground underline decoration-line-strong underline-offset-4 hover:decoration-accent ${linkFocusRing}`}
                  >
                    Contact
                  </Link>{' '}
                  section on this website or the support options in the Market Blueprints
                  mobile app.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}
