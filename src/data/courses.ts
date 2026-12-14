/**
 * Course catalog data.
 *
 * There is currently a single course: "Basic to Advance", taught through
 * live classes. No prices, student counts, ratings, or performance claims.
 * The optional fields are reserved for the future Courses page and student
 * portal; only add them once real course data exists.
 */

/** Abstract blueprint-style visual identity rendered by course cards. */
export type CourseMotif = 'structure' | 'balance' | 'grid'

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
  price?: number
  lessons?: number
  duration?: string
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
  },
]
