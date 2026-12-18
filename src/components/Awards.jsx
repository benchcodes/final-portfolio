import { usePortfolioContent } from '../context/usePortfolioContent'

function Awards() {
  const { awards } = usePortfolioContent()

  return (
    <section id="awards" className="w-full bg-[#0a0a0b] py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-purple-300">{awards.kicker}</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{awards.title}</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-400">{awards.description}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {awards.items.map((item) => (
            <div key={item.title} className="rounded-xl border border-white/10 bg-[#101013] p-5">
              <span className="award-icon" aria-hidden="true">{item.icon}</span>
              <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-purple-300">{item.category}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>

        {awards.certifications?.length > 0 && (
          <div className="mt-8 rounded-xl border border-white/10 bg-[#101013] p-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Certifications</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {awards.certifications.map((cert) => (
                <li key={cert.title} className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="font-medium text-white">{cert.title}</span>
                  <span className="shrink-0 text-slate-400">{cert.issuer} · {cert.date}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

export default Awards
