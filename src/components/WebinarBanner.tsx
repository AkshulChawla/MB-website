import { Link, useLocation } from 'react-router-dom'
import { WEBINAR } from '../config/webinar'

/**
 * Site-wide announcement bar. The whole strip is a link to the webinar
 * registration page. Hidden on that page so it does not compete with the form.
 */
export default function WebinarBanner() {
  const { pathname } = useLocation()
  if (pathname === WEBINAR.path) return null

  return (
    <Link
      to={WEBINAR.path}
      className="group block bg-gradient-to-r from-[#f5a623] via-[#ffd700] to-[#f5a623] text-navy focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-navy"
    >
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-3 px-5 py-2.5 sm:px-8 lg:px-10">
        <p className="flex min-w-0 flex-1 items-center gap-2.5 text-[13px] font-medium leading-snug sm:gap-3 sm:text-sm">
          <span className="inline-flex h-8 shrink-0 items-center gap-2 rounded-btn bg-navy px-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent shadow-[0_1px_0_rgb(255_255_255/18%),0_6px_16px_rgb(8_8_8/25%)] sm:px-3 sm:text-xs sm:tracking-[0.16em]">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-[#ff3b30] animate-live-dot"
            />
            <span className="animate-live-label">{WEBINAR.bannerLabel}</span>
          </span>
          <span className="min-w-0">{WEBINAR.bannerText}</span>
        </p>
        <span className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-btn bg-navy px-3.5 text-[13px] font-semibold tracking-tight text-accent shadow-[0_1px_0_rgb(255_255_255/18%),0_6px_16px_rgb(8_8_8/25%)] transition-[background-color,transform] duration-200 group-hover:bg-black group-hover:text-[#ffe56a]">
          {WEBINAR.bannerCta}
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </div>
    </Link>
  )
}
