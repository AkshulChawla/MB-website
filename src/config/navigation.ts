/**
 * Centralized navigation data for the public website.
 *
 * Dedicated course/about/contact routes are not built yet, so items with
 * an `anchor` still point at the matching homepage section. Use
 * `resolveNavHref` so those links work from any page (including legal).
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

export const LOGIN_LINK: NavItem = { label: 'Login', path: '/login' }
