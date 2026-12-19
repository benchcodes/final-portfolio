import { useEffect, useState } from 'react'
import { usePortfolioContent } from '../context/usePortfolioContent'
import ArrowUpRight from './ArrowUpRight'

const WIDE_QUERY = '(min-width: 48rem)'

function Header() {
  const portfolioContent = usePortfolioContent()
  const [isWide, setIsWide] = useState(() => window.matchMedia(WIDE_QUERY).matches)
  const githubUrl = portfolioContent.github || 'https://github.com/benchcodes'

  useEffect(() => {
    const mediaQuery = window.matchMedia(WIDE_QUERY)
    const syncLayout = () => setIsWide(mediaQuery.matches)
    syncLayout()
    mediaQuery.addEventListener('change', syncLayout)
    return () => mediaQuery.removeEventListener('change', syncLayout)
  }, [])

  const links = [
    ['#home', 'Home'],
    ['#about', 'About'],
    ['#skills', 'Skills'],
    ['#projects', 'Projects'],
    ['#awards', 'Awards'],
    ['#contact', 'Contact'],
  ]

  function closeMenu(event) {
    const menu = event.currentTarget.closest('[popover]')
    if (menu?.matches(':popover-open')) menu.hidePopover()
  }

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#08090c]/90 text-white backdrop-blur-md">
      <nav
        aria-label="Primary"
        className={`site-nav-shell mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 ${isWide ? 'site-nav-inline' : ''}`}
      >
        <a href="#home" onClick={closeMenu} className="site-logo text-sm font-semibold tracking-tight text-white sm:text-base">
          {portfolioContent.brand}
        </a>

        <button
          type="button"
          popovertarget="site-menu"
          popovertargetaction="toggle"
          aria-controls="site-menu"
          className="menu-toggle inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span>Menu</span>
        </button>

        <ul id="site-menu" className="site-menu" popover={isWide ? undefined : 'auto'}>
          {links.map(([href, label]) => (
            <li key={href}>
              <a href={href} onClick={closeMenu} className="site-nav-link">{label}</a>
            </li>
          ))}
          <li>
            <a href={githubUrl} target="_blank" rel="noreferrer" onClick={closeMenu} className="site-nav-link">
              GitHub <ArrowUpRight className="inline-block h-3.5 w-3.5 align-[-0.15em]" />
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header
