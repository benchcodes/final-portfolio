import { usePortfolioContent } from '../context/usePortfolioContent'
import ArrowUpRight from './ArrowUpRight'

function Project() {
  const portfolioContent = usePortfolioContent()
  const { projects } = portfolioContent

  return (
    <section className="w-full bg-black py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-purple-300">{projects.kicker}</p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{projects.title}</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-400">
              {projects.description}
            </p>
          </div>
          {projects.moreLabel && projects.moreLink && (
            <a
              href={projects.moreLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/5 focus:outline-none focus:ring-2 focus:ring-purple-300"
            >
              {projects.moreLabel} <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.items.map((project) => (
            <article
              key={project.title}
              className="project-card flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0d0d10]"
            >
              <div className="project-card-image">
                {project.image ? (
                  <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" decoding="async" />
                ) : (
                  <span className="project-card-image-fallback" aria-hidden="true">{project.title}</span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
                {(project.liveLink || project.repoLink) && (
                  <div className="mt-5 flex items-center gap-5 text-sm font-medium">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-white underline decoration-white/30 underline-offset-4 transition hover:decoration-white"
                      >
                        Live site <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    {project.repoLink && (
                      <a
                        href={project.repoLink}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-300 underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-white/60"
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
