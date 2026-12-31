import { useEffect, useState } from 'react'
import { navLinks, site } from '../data/site'
import { useActiveSection } from '../hooks/hooks'
import { CloseIcon, MenuIcon } from './Icons'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(navLinks.map((l) => l.id))

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'border-b border-line bg-void/75 py-3 backdrop-blur-xl' : 'py-6'
        }`}
      >
        <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-6 md:px-12" aria-label="Main">
          <a href="#home" className="group flex items-center gap-3" aria-label={`${site.name} — home`}>
            <span className="grid h-9 w-9 place-items-center rounded-md bg-accent font-display text-lg font-black text-void transition-transform duration-300 group-hover:rotate-[-8deg]">
              AU
            </span>
            <span className="hidden text-sm font-semibold uppercase tracking-[0.2em] sm:block">{site.firstName}</span>
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`relative py-2 text-[12px] font-semibold uppercase tracking-[0.2em] transition-colors hover:text-ink ${
                    active === l.id ? 'text-ink' : scrolled ? 'text-muted' : 'text-ink'
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-500 ${
                      active === l.id ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden rounded-full border border-accent px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.18em] text-accent transition-colors hover:bg-accent hover:text-void sm:block"
            >
              Hire me
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:border-ink lg:hidden"
              aria-label="Open menu"
            >
              <MenuIcon />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[80] flex flex-col bg-void px-6 py-6 transition-all duration-500 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">Menu</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:border-ink"
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>
        <ul className="mt-10 flex flex-1 flex-col justify-center gap-2">
          {navLinks.map((l, i) => (
            <li key={l.id} className="overflow-hidden">
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : '0ms' }}
                className={`display block text-6xl transition-all duration-700 sm:text-7xl ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                } ${active === l.id ? 'text-ink' : 'text-muted hover:text-ink'}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">
          {site.role} · {site.location}
        </p>
      </div>
    </>
  )
}
