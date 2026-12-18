import { useState } from 'react'
import { usePortfolioContent } from '../context/usePortfolioContent'
import ArrowUpRight from './ArrowUpRight'

function Header() {
  const portfolioContent = usePortfolioContent()
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)
  const githubUrl = portfolioContent.github || 'https://github.com/benchcodes'

  const links = [
    ['#home', 'Home'],
    ['#about', 'About'],
    ['#skills', 'Skills'],
    ['#projects', 'Projects'],
    ['#awards', 'Awards'],
    ['#contact', 'Contact'],
  ]

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 px-3 pt-2 text-white sm:px-5">
      <nav className={`site-nav-shell mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${isOpen ? 'site-nav-shell-open' : ''}`}>
        <div className="site-nav-row flex h-12 items-center justify-between">
          <a href="#home" onClick={closeMenu} className="site-logo font-mono text-xs font-medium tracking-[0.16em] sm:text-sm">
            {portfolioContent.brand}
          </a>

          <div className="site-nav hidden items-center gap-6 md:flex">
            {links.map(([href, label]) => (
              <a key={href} href={href} className="site-nav-link">{label}</a>
            ))}
            <a href={githubUrl} target="_blank" rel="noreferrer" className="site-nav-link">
              GitHub <ArrowUpRight className="inline-block h-3.5 w-3.5 align-[-0.15em]" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            className="menu-toggle inline-flex items-center justify-center rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-purple-400 md:hidden"
          >
            <svg
              className={`h-5 w-5 menu-icon ${isOpen ? 'menu-icon-open' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>

        <div
          className={`mobile-nav ${isOpen ? 'mobile-nav-open' : ''} md:hidden`}
          aria-hidden={!isOpen}
          inert={!isOpen}
        >
          <div className="mobile-nav-inner">
            {links.map(([href, label]) => (
              <a key={href} href={href} onClick={closeMenu} className="mobile-nav-link">{label}</a>
            ))}
            <a href={githubUrl} target="_blank" rel="noreferrer" onClick={closeMenu} className="mobile-nav-link">
              GitHub <ArrowUpRight className="inline-block h-3.5 w-3.5 align-[-0.15em]" />
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
