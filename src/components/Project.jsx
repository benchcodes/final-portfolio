import { usePortfolioContent } from '../context/usePortfolioContent'
import ArrowUpRight from './ArrowUpRight'

function Project() {
  const portfolioContent = usePortfolioContent()
  const { projects } = portfolioContent

  return (
    <section className="w-full border-t border-white/5 bg-[#08090c] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div data-reveal className="max-w-2xl">
            <p className="section-eyebrow">{projects.kicker}</p>
            <h2 className="section-heading">{projects.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">{projects.description}</p>
          </div>
          {projects.moreLabel && projects.moreLink && (
            <a
              href={projects.moreLink}
              target="_blank"
              rel="noreferrer"
              data-reveal="1"
              className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-white/30 hover:bg-white/[0.05] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
            >
              {projects.moreLabel} <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.items.map((project, index) => (
            <article
              key={project.title}
              data-reveal={index % 2 === 0 ? '0' : '1'}
              className="project-card flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0e0f14]"
            >
              <div className="project-card-image">
                {project.image ? (
                  <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" decoding="async" />
                ) : (
                  <span className="project-card-image-fallback" aria-hidden="true">{project.title}</span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold tracking-tight text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>
                <div className="mb-5 mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
                {(project.liveLink || project.repoLink) && (
                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/5 pt-5 text-sm font-medium">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-indigo-300 underline decoration-indigo-300/50 underline-offset-4 transition-colors hover:text-indigo-200 hover:decoration-indigo-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300"
                      >
                        Live site <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    {project.repoLink && (
                      <a
                        href={project.repoLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-slate-300 underline decoration-white/40 underline-offset-4 transition-colors hover:text-white hover:decoration-white/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300"
                      >
                        Source code <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Project
