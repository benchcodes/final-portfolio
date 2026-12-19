import { usePortfolioContent } from '../context/usePortfolioContent'

function Awards() {
  const { awards } = usePortfolioContent()

  return (
    <section id="awards" className="w-full border-t border-white/5 bg-[#0a0b0f] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div data-reveal className="mb-12 max-w-2xl">
          <p className="section-eyebrow">{awards.kicker}</p>
          <h2 className="section-heading">{awards.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">{awards.description}</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col gap-5">
            {awards.items.map((item) => (
              <div key={item.title} data-reveal="0" className="flex-1 rounded-xl border border-white/10 bg-[#0e0f14] p-6">
                <div className="flex items-start gap-4">
                  <span className="award-icon" aria-hidden="true">{item.icon}</span>
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-white">{item.title}</h3>
                    <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-indigo-300">{item.category}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">{item.detail}</p>
              </div>
            ))}
          </div>

          {awards.certifications?.length > 0 && (
            <div data-reveal="1" className="rounded-xl border border-white/10 bg-[#0e0f14] p-6">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Certifications</h3>
              <ul className="mt-5 divide-y divide-white/5">
                {awards.certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                  >
                    <span className="text-sm font-medium text-white">{cert.title}</span>
                    <span className="shrink-0 text-xs text-slate-400">
                      {cert.issuer} <span aria-hidden="true">&middot;</span> {cert.date}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Awards
