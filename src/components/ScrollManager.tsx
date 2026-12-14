import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Scrolls to the top on route changes, or to a matching element when the
 * URL has a hash (used for homepage section links from legal pages).
 */
export default function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }

    const id = decodeURIComponent(hash.slice(1))
    if (id === 'top') {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
      return
    }

    const scrollToHash = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    scrollToHash()
    const timer = window.setTimeout(scrollToHash, 80)
    return () => window.clearTimeout(timer)
  }, [pathname, hash])

  return null
}
