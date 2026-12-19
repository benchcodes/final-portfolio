import { usePortfolioContent } from '../context/usePortfolioContent'
import ArrowUpRight from './ArrowUpRight'

function Footer() {
  const portfolioContent = usePortfolioContent()
  const githubUrl = portfolioContent.github || 'https://github.com/benchcodes'
  return (
    <footer className="border-t border-white/10 bg-[#08090c] px-5 py-9 text-slate-400 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-sm sm:flex-row">
        <p>&copy; {new Date().getFullYear()} {portfolioContent.name}</p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <a href={githubUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300">
            GitHub <ArrowUpRight className="inline-block h-3.5 w-3.5 align-[-0.15em]" />
          </a>
          <a href={`mailto:${portfolioContent.contact.email}`} className="transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300">
            {portfolioContent.contact.email}
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
