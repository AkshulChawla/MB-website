import { Link } from 'react-router-dom'
import LegalPage, { type LegalSection } from '../components/LegalPage'

const linkClass =
  'text-foreground underline decoration-line-strong underline-offset-4 hover:decoration-accent rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'

const SECTIONS: LegalSection[] = [
  {
    id: 'read-this',
    number: '01',
    title: 'Read this carefully',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'This Risk Disclaimer applies to the Market Blueprints website, mobile application, courses, videos, and any other educational material we publish, including on YouTube.',
          'Trading and investing involve a real risk of loss. Do not use the Services unless you understand that you can lose money.',
        ],
      },
    ],
  },
  {
    id: 'education-only',
    number: '02',
    title: 'Education only — not advice',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Everything we publish is for education and information only. It is not financial, investment, tax, or legal advice. It is not a recommendation, solicitation, or offer to buy or sell any security, derivative, currency, commodity, or other instrument.',
          'We do not know your financial situation, objectives, or risk tolerance, and we do not provide personalized recommendations.',
        ],
      },
    ],
  },
  {
    id: 'not-a-broker',
    number: '03',
    title: 'We are not a broker or adviser',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Market Blueprints is an education brand. We are not a broker, exchange, investment adviser, research analyst, or portfolio manager. We do not execute trades, manage money, or hold client funds.',
        ],
      },
    ],
  },
  {
    id: 'risk-of-loss',
    number: '04',
    title: 'Trading involves substantial risk',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'You can lose some or all of the capital you put at risk. Markets can move against you quickly. Leveraged products, futures, options, and other derivatives can magnify both gains and losses.',
          'Only trade with money you can afford to lose. Consider your experience, financial resources, and whether trading is appropriate for you. If you are unsure, seek advice from a licensed professional.',
        ],
      },
    ],
  },
  {
    id: 'no-guarantees',
    number: '05',
    title: 'No profit guarantee',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'No course, strategy, educator, system, or process can guarantee profits or protect you from loss. Market Blueprints does not promise financial results, income, or a particular trading outcome.',
          'Your results will depend on many factors outside our control, including market conditions, your decisions, your risk management, and how consistently you apply what you learn.',
        ],
      },
    ],
  },
  {
    id: 'no-signals',
    number: '06',
    title: 'No signals or trade calls',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'The primary focus of Market Blueprints is education, not signal dependency. We do not provide trading signals or tell you which trades to take.',
          'Examples used in lessons are for illustration. They are not instructions to enter or exit a live position.',
        ],
      },
    ],
  },
  {
    id: 'your-responsibility',
    number: '07',
    title: 'You are responsible for your decisions',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Any decision to trade, invest, or risk capital is yours alone. You are solely responsible for your analysis, orders, position sizing, and results.',
          'Do your own research. A structured process can support better decisions; it cannot remove market risk.',
        ],
      },
    ],
  },
  {
    id: 'past-performance',
    number: '08',
    title: 'Past performance',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'Any historical example, case study, backtest, or illustration is not a reliable indicator of future results. Markets change. What appeared to work in one period may not work in another.',
        ],
      },
    ],
  },
  {
    id: 'third-parties',
    number: '09',
    title: 'Brokers and third-party tools',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          'If you use a broker, exchange, charting platform, or other third-party tool, that provider’s terms, fees, and risks apply. Market Blueprints is not responsible for third-party services, outages, or the execution of your trades.',
        ],
      },
    ],
  },
  {
    id: 'related',
    number: '10',
    title: 'Related documents',
    blocks: [
      {
        type: 'paragraphs',
        children: [
          <>
            Use of the Services is also subject to our{' '}
            <Link to="/terms" className={linkClass}>
              Terms &amp; Conditions
            </Link>{' '}
            and{' '}
            <Link to="/privacy-policy" className={linkClass}>
              Privacy Policy
            </Link>
            . If there is a conflict about trading risk, this Risk Disclaimer is meant to be
            read together with those documents.
          </>,
        ],
      },
    ],
  },
]

export default function RiskDisclaimer() {
  return (
    <LegalPage
      path="/risk-disclaimer"
      eyebrow="Legal"
      title="Risk Disclaimer"
      description="Trading involves risk. Market Blueprints is education — not financial advice, signals, or a promise of profit."
      sheetLabel="MB / RISK · 013"
      banner={{
        tone: 'gold',
        title: 'You can lose money',
        body: 'Nothing on this website, in the mobile app, or in our courses is a recommendation to buy or sell any financial instrument. Capital is at risk. Never trade with money you cannot afford to lose.',
      }}
      sections={SECTIONS}
    />
  )
}
