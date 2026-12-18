import { usePortfolioContent } from '../context/usePortfolioContent'

const skillIcons = {
  code: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  database: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
    </svg>
  ),
  design: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
}

function Skills() {
  const portfolioContent = usePortfolioContent()
  return (
    <section className="w-full bg-[#0a0a0b] py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-white">{portfolioContent.skillsSection.title}</h2>
          <p className="text-base text-slate-400">{portfolioContent.skillsSection.description}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {portfolioContent.skills.map((category) => (
            <div
              key={category.title}
              className="skill-card rounded-xl border border-white/10 bg-[#101013] p-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-purple-300">
                {skillIcons[category.icon]}
              </div>
              <h3 className="mb-1 text-lg font-semibold text-white">{category.title}</h3>
              <p className="mb-4 text-sm text-slate-400">{category.subtitle}</p>
              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center text-sm text-slate-300">
                    <span className="mr-2 h-1.5 w-1.5 rounded-full bg-purple-400" aria-hidden="true" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
