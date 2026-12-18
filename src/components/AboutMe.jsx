import { usePortfolioContent } from '../context/usePortfolioContent'

function AboutMe() {
  const portfolioContent = usePortfolioContent()
  return (
    <section className="w-full bg-black py-20">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <h2 className="mb-6 text-3xl font-bold tracking-tight text-white">{portfolioContent.about.title}</h2>
        {portfolioContent.about.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mb-4 text-base leading-relaxed text-slate-300 sm:text-lg">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  )
}

export default AboutMe
