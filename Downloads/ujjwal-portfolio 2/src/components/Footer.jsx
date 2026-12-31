import { site } from '../data/site'

export default function Footer() {
  return (
    <footer className="overflow-hidden border-t border-line px-6 pb-8 pt-16 md:px-12">
      <div className="container-x">
        <p className="display outline-text select-none whitespace-nowrap text-center text-[clamp(2.2rem,9.2vw,9rem)]" aria-hidden="true">
          {site.name}
        </p>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-ink md:flex-row">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <span>
            {site.role} · {site.location}
          </span>
          <a href="#home" className="transition-colors hover:text-accent">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
