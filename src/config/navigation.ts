/**
 * Centralized navigation data for the public website.
 *
 * About and contact still use homepage anchors until those dedicated
 * routes exist. Courses has a buying page, and the nav item still
 * points at the homepage course section. Use `resolveNavHref` so those
 * links work from any page (including legal).
 */
export type NavItem = {
  label: string
  path: string
  /** Homepage section hash, used until a dedicated route exists. */
  anchor?: string
}

/** Hash links stay on `/` until the dedicated pages exist. */
export function resolveNavHref(item: NavItem) {
  return item.anchor ? `/${item.anchor}` : item.path
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', path: '/', anchor: '#top' },
  { label: 'Courses', path: '/courses', anchor: '#courses' },
  { label: 'Free Education', path: '/free-education', anchor: '#free-education' },
  { label: 'About', path: '/about', anchor: '#meet-the-founder' },
  { label: 'FAQ', path: '/faq', anchor: '#faq' },
  { label: 'Contact', path: '/contact', anchor: '#contact' },
]

/**
 * Live student portal, opened in a new tab. The app sends `/` to
 * `/student/login`. A direct link to `/student/login` 404s on Amplify
 * until a rewrite serves the app for that path, so Login opens the portal root.
 */
export const LOGIN_LINK: NavItem = {
  label: 'Login',
  path: 'https://mb-student-portal.amplify.app/',
}
