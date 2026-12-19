import { usePortfolioContent } from '../context/usePortfolioContent'
import ArrowUpRight from './ArrowUpRight'

function NameSection() {
  const portfolioContent = usePortfolioContent()
  return (
    <div className="hero-copy order-2 max-w-2xl md:order-1">
      <p className="hero-eyebrow mb-5">
        <span aria-hidden="true" />
        Hello, I&apos;m
      </p>
      <h1 className="hero-title">{portfolioContent.name}</h1>
      <p className="hero-role mt-5 text-lg font-medium text-slate-200 sm:text-xl">{portfolioContent.role}</p>
      <p className="hero-intro mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
        {portfolioContent.intro}
      </p>
      <div className="hero-actions mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a href="#projects" className="hero-button hero-button-primary">
          View my projects <ArrowUpRight className="h-4 w-4" />
        </a>
        <a href="#contact" className="hero-button hero-button-secondary">
          Get in touch <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  )
}

export default NameSection
