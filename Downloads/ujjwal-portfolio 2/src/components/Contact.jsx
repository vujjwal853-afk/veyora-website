import { useState } from 'react'
import { site } from '../data/site'
import { categories } from '../data/projects'
import { ArrowUpRight } from './Icons'
import { Button, MaskHeading, Reveal, SectionLabel } from './ui'

const projectTypes = [...categories, 'Something else']

const field =
  'w-full border-0 border-b border-line bg-transparent py-3 text-lg text-ink placeholder:text-muted transition-colors hover:border-muted focus:border-accent focus:outline-none focus:ring-0'
const label = 'mb-1 block font-mono text-[10px] uppercase tracking-[0.28em] text-ink'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | mailto | error
  const { contact } = site

  const links = [
    { name: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { name: 'Instagram', value: contact.instagram.label, href: contact.instagram.url },
    { name: 'LinkedIn', value: contact.linkedin.label, href: contact.linkedin.url },
    { name: 'WhatsApp', value: contact.whatsapp.label, href: contact.whatsapp.url },
  ]

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    if (contact.formEndpoint) {
      setStatus('sending')
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        })
        if (!res.ok) throw new Error('Request failed')
        form.reset()
        setStatus('sent')
      } catch {
        setStatus('error')
      }
      return
    }

    // No form service configured → open the visitor's email app with the message pre-filled.
    const subject = encodeURIComponent(`${data.projectType} enquiry from ${data.name}`)
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nProject type: ${data.projectType}\n\n${data.message}`,
    )
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
    setStatus('mailto')
  }

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-muted/10 blur-[140px]" />
      <div className="container-x relative">
        <Reveal>
          <SectionLabel index="07">Contact</SectionLabel>
        </Reveal>
        <MaskHeading
          className="mt-8 text-[clamp(3rem,10vw,9.5rem)]"
          lines={["LET'S CREATE", { text: 'SOMETHING', outline: true }, { text: 'AMAZING.', accent: true }]}
        />

        <div className="mt-20 grid gap-16 lg:grid-cols-12 lg:gap-24">
          {/* Links */}
          <ul className="lg:col-span-5">
            {links.map((l, i) => (
              <Reveal as="li" key={l.name} delay={i * 80}>
                <a
                  href={l.href}
                  target={l.name === 'Email' ? undefined : '_blank'}
                  rel="noreferrer noopener"
                  className="group flex items-center justify-between gap-4 border-t border-line py-6 transition-colors duration-300 last:border-b hover:border-muted"
                >
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.28em] text-ink">{l.name}</span>
                    <span className="mt-1 block break-all text-xl font-semibold transition-transform duration-500 group-hover:translate-x-2 md:text-2xl">
                      {l.value}
                    </span>
                  </span>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line transition-all duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-void">
                    <ArrowUpRight />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>

          {/* Form */}
          <Reveal delay={150} className="lg:col-span-7">
            <form onSubmit={onSubmit} className="space-y-8" noValidate={false}>
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className={label}>
                    Your name
                  </label>
                  <input id="name" name="name" type="text" required autoComplete="name" placeholder="Jane Doe" className={field} />
                </div>
                <div>
                  <label htmlFor="email" className={label}>
                    Your email
                  </label>
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder="jane@example.com" className={field} />
                </div>
              </div>
              <div>
                <label htmlFor="projectType" className={label}>
                  Project type
                </label>
                <select id="projectType" name="projectType" required defaultValue="" className={`${field} appearance-none`}>
                  <option value="" disabled className="bg-void">
                    Select a project type
                  </option>
                  {projectTypes.map((t) => (
                    <option key={t} value={t} className="bg-void">
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="message" className={label}>
                  Tell me about your project
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="What are you making, who is it for, and when do you need it?"
                  className={`${field} resize-none`}
                />
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <Button type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send inquiry'}
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
                <p role="status" className="text-sm text-ink">
                  {status === 'sent' && "Thanks — your message is in. I'll get back to you soon."}
                  {status === 'mailto' && 'Opening your email app with the message ready to send…'}
                  {status === 'error' && 'Something went wrong. Please try again or email me directly.'}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
