/**
 * Course catalog data.
 *
 * There is currently a single course: "Basic to Advance", taught through
 * live classes. The fee is in Indian rupees. No student counts, ratings,
 * or performance claims. Optional fields stay empty until real data exists.
 */

/** Abstract blueprint-style visual identity rendered by course cards. */
export type CourseMotif = 'structure' | 'balance' | 'grid'

export type CourseModule = {
  number: string
  title: string
  description: string
}

export type Course = {
  id: string
  slug: string
  title: string
  description: string
  level: string
  topics: string[]
  motif: CourseMotif
  /** Taught through live classes rather than pre-recorded lessons. */
  liveClasses?: boolean
  /** Primary course — gets the spotlight treatment on the homepage. */
  featured?: boolean
  /* Reserved for real course data (courses page / student portal): */
  thumbnail?: string
  /** Course fee in Indian rupees. */
  price?: number
  lessons?: number
  duration?: string
  /** Public buying-page path, e.g. /courses/basic-to-advance. */
  path?: string
  startLabel?: string
  formatLabel?: string
  includes?: string[]
  curriculum?: CourseModule[]
  audience?: string[]
  notFor?: string[]
}

export const FEATURED_COURSES: Course[] = [
  {
    id: 'course-basic-to-advance',
    slug: 'basic-to-advance',
    title: 'Basic to Advance',
    description:
      'A complete, structured trading course that takes you from the fundamentals of markets and price action through to advanced concepts — covering risk management, trading psychology, and a repeatable trading process.',
    level: 'Beginner → Advanced',
    topics: ['Market Basics', 'Price Action', 'Risk Management', 'Trading Psychology'],
    motif: 'structure',
    liveClasses: true,
    featured: true,
    price: 11000,
    path: '/courses/basic-to-advance',
    startLabel: 'January 2027',
    formatLabel: 'Live classes',
    includes: [
      'Live classes covering the full Basic to Advance path',
      'Market basics, price action, risk management, and trading psychology',
      'A repeatable process for planning, executing, and reviewing trades',
      'Education focused on understanding the market, not on trading signals',
    ],
    curriculum: [
      {
        number: '01',
        title: 'Market Basics',
        description:
          'How markets work, how price moves, and the chart-reading foundations to have in place before more advanced ideas.',
      },
      {
        number: '02',
        title: 'Price Action',
        description:
          'Read price with context. Study market structure, setups, and the reasoning behind entries and exits.',
      },
      {
        number: '03',
        title: 'Risk Management',
        description:
          'Protect capital first. Cover risk, position sizing, and trade management before thinking about returns.',
      },
      {
        number: '04',
        title: 'Trading Psychology',
        description:
          'Build the discipline to follow a process, review decisions, and avoid trading from fear, greed, or impulse.',
      },
    ],
    audience: [
      'Beginners who want a structured start instead of jumping between strategies',
      'Traders who already have some experience but feel their approach lacks a process',
      'People who want to learn gold and crypto with risk and discipline at the centre',
    ],
    notFor: [
      'Anyone looking for trading signals or guaranteed profits',
      'Anyone under 18, or anyone who cannot enter a binding purchase',
    ],
  },
]

export function getCourseBySlug(slug: string) {
  return FEATURED_COURSES.find((course) => course.slug === slug)
}

export function formatInr(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`
}
