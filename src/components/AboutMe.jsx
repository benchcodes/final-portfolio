import { usePortfolioContent } from '../context/usePortfolioContent'

function AboutMe() {
  const portfolioContent = usePortfolioContent()
  return (
    <section className="w-full border-t border-white/5 bg-[#08090c] py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-16">
        <div data-reveal>
          <p className="section-eyebrow">About</p>
          <h2 className="section-heading">{portfolioContent.about.title}</h2>
        </div>
        <div className="space-y-5">
          {portfolioContent.about.paragraphs.map((paragraph) => (
            <p key={paragraph} data-reveal className="max-w-[68ch] text-base leading-relaxed text-slate-300 sm:text-[1.0625rem] sm:leading-8">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutMe
