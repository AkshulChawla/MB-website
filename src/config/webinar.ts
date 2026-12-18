/**
 * Public webinar details. Update the labels here when the date, time,
 * or session title is confirmed — the banner and registration page both
 * read from this file.
 */
export const WEBINAR_PATH = '/webinar'

export const WEBINAR = {
  path: WEBINAR_PATH,
  bannerLabel: 'Live webinar',
  bannerText: 'Join our upcoming live session on structured gold and crypto trading.',
  bannerCta: 'Register',
  eyebrow: 'Live webinar',
  title: 'Learn the markets. Build the process.',
  description:
    'A live Market Blueprints session on how gold and crypto markets move, how to think about risk, and how to follow a process — without signals or shortcuts.',
  dateLabel: 'Upcoming live session',
  formatLabel: 'Online',
  audienceLabel: 'Beginners and traders who want a clearer process',
  topics: [
    'How markets move, and what actually matters',
    'Risk management before any trade idea',
    'A repeatable process you can follow',
    'Questions from attendees',
  ],
} as const

export const TRADING_EXPERIENCE_OPTIONS = [
  { value: 'beginner', label: 'Beginner – just starting' },
  { value: 'under-6-months', label: 'Less than 6 months' },
  { value: '6-months-2-years', label: '6 months – 2 years' },
  { value: 'over-2-years', label: 'More than 2 years' },
] as const

export const TRADING_INTEREST_OPTIONS = [
  { value: 'intraday', label: 'Intraday trading' },
  { value: 'swing', label: 'Swing trading' },
  { value: 'options', label: 'Options trading' },
  { value: 'equity', label: 'Equity trading' },
  { value: 'exploring', label: 'Still exploring' },
] as const

export const TRADING_CHALLENGE_OPTIONS = [
  { value: 'entry-exit', label: 'Understanding entry and exit' },
  { value: 'technical-analysis', label: 'Technical analysis' },
  { value: 'risk-management', label: 'Risk management' },
  { value: 'discipline', label: 'Trading discipline' },
  { value: 'opportunities', label: 'Identifying trading opportunities' },
  { value: 'basics', label: 'Still learning the basics' },
] as const
