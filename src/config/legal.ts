/**
 * Shared legal-page metadata. Paths match the footer and the React Router
 * routes in App. Keep these in one place so labels and URLs cannot drift.
 */
export const LEGAL_UPDATED = '18 December 2026'

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms' },
  { label: 'Risk Disclaimer', path: '/risk-disclaimer' },
] as const

export type LegalPath = (typeof LEGAL_LINKS)[number]['path']
