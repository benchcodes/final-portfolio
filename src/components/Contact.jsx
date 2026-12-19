import { useState } from 'react'
import { usePortfolioContent } from '../context/usePortfolioContent'

const inputClass =
  'w-full rounded-lg border border-white/35 bg-[#08090c] px-4 py-3 text-base text-slate-100 placeholder-slate-400 transition-colors focus:border-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400'

const contactIcons = {
  email: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  phone: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  location: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  github: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  ),
}

function Contact() {
  const portfolioContent = usePortfolioContent()
  const [status, setStatus] = useState('')
  const { contact } = portfolioContent
  const githubUrl = portfolioContent.github || 'https://github.com/benchcodes'

  const contactItems = [
    { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, icon: 'email' },
    { label: 'Phone', value: contact.phone, href: `tel:${contact.phoneLink}`, icon: 'phone' },
    { label: 'Location', value: contact.location, icon: 'location' },
    { label: 'GitHub', value: 'github.com/benchcodes', href: githubUrl, icon: 'github', external: true },
  ]

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const email = formData.get('email')
    const message = formData.get('message')
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)

    setStatus('Opening your email app with this message ready to send…')
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="w-full border-t border-white/5 bg-[#08090c] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div data-reveal className="mb-12 max-w-2xl">
          <p className="section-eyebrow">Contact</p>
          <h2 className="section-heading">Get In Touch</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            Have a role, a project, or a question? Email or call me — I usually reply within a day.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
          <div data-reveal="0" className="flex flex-col rounded-xl border border-white/10 bg-[#0e0f14] px-5 sm:px-6">
            <h3 className="border-b border-white/5 py-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Contact information
            </h3>
            <ul className="flex flex-1 flex-col divide-y divide-white/5">
              {contactItems.map((item) => (
                <li key={item.label} className="flex flex-1 items-center gap-4 py-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-indigo-300">
                    {contactIcons[item.icon]}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium uppercase tracking-[0.12em] text-slate-400">{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                        className="mt-1 block break-all text-sm font-medium text-slate-100 transition-colors hover:text-indigo-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="mt-1 block text-sm font-medium text-slate-100">{item.value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal="1" className="rounded-xl border border-white/10 bg-[#0e0f14] p-6 sm:p-8">
            <h3 className="text-lg font-semibold tracking-tight text-white">Send a message</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              This form opens your email app with the message filled in — nothing is sent from this site until you hit send there.
            </p>

            <form
              className="mt-6 space-y-5"
              action={`mailto:${contact.email}`}
              method="post"
              encType="text/plain"
              onSubmit={handleSubmit}
            >
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-200">Name</label>
                <input id="name" name="name" type="text" autoComplete="name" required placeholder="Your name" className={inputClass} />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-200">Email</label>
                <input id="email" name="email" type="email" autoComplete="email" required placeholder="your.email@example.com" className={inputClass} />
              </div>
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-200">Message</label>
                <textarea id="message" name="message" placeholder="Your message..." rows={5} required className={inputClass} />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#08090c] transition-colors hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
              >
                Open email draft
              </button>
              <p className="text-sm text-slate-400" aria-live="polite">{status}</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
