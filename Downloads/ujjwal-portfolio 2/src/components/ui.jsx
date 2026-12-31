import { useEffect, useState } from 'react'
import { useInView, useScrollProgress } from '../hooks/hooks'

/** Fade/slide-in on scroll. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, inView] = useInView()
  return (
    <Tag ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

/**
 * Giant masked headline. `lines` is an array of strings or { text, accent: true, outline: true }.
 * Pass `trigger` (boolean) to control timing manually (used by the hero).
 */
export function MaskHeading({ lines, as: Tag = 'h2', className = '', trigger }) {
  const [ref, inView] = useInView({ threshold: 0.25 })
  const show = trigger ?? inView
  return (
    <Tag ref={ref} className={`display ${show ? 'in' : ''} ${className}`}>
      {lines.map((line, i) => {
        const item = typeof line === 'string' ? { text: line } : line
        return (
          <span key={i} className="mask-line">
            <span
              style={{ '--d': `${i * 120}ms` }}
              className={item.accent ? 'text-muted' : item.outline ? 'outline-text' : ''}
            >
              {item.text}
            </span>
          </span>
        )
      })}
    </Tag>
  )
}

export function SectionLabel({ index, children }) {
  return (
    <p className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.35em] text-ink">
      <span className="h-px w-10 bg-accent" />
      {index} — {children}
    </p>
  )
}

/** Pill button with a fill-sweep hover. */
export function Button({ href, variant = 'primary', children, className = '', ...rest }) {
  const styles =
    variant === 'primary'
      ? 'bg-accent text-void'
      : 'border border-muted text-ink hover:border-ink hover:text-void'
  const sweep = variant === 'primary' ? 'bg-muted' : 'bg-ink'
  const Tag = href ? 'a' : 'button'
  return (
    <Tag
      href={href}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 text-[13px] font-bold uppercase tracking-[0.16em] transition-colors duration-300 ${styles} ${className}`}
      {...rest}
    >
      <span className={`absolute inset-0 translate-y-full rounded-full ${sweep} transition-transform duration-500 ease-out group-hover:translate-y-0`} />
      <span className="relative z-10 flex items-center gap-3">{children}</span>
    </Tag>
  )
}

/** Running 24fps timecode — a small nod to the edit suite. */
export function Timecode({ className = '' }) {
  const [t, setT] = useState('00:00:00:00')
  useEffect(() => {
    const start = performance.now()
    const id = setInterval(() => {
      const total = (performance.now() - start) / 1000
      const h = Math.floor(total / 3600)
      const m = Math.floor((total % 3600) / 60)
      const s = Math.floor(total % 60)
      const f = Math.floor((total % 1) * 24)
      const p = (n) => String(n).padStart(2, '0')
      setT(`${p(h)}:${p(m)}:${p(s)}:${p(f)}`)
    }, 1000 / 24)
    return () => clearInterval(id)
  }, [])
  return <span className={`font-mono tabular-nums ${className}`}>{t}</span>
}

export function ScrollProgress() {
  const p = useScrollProgress()
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px]">
      <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${p})` }} />
    </div>
  )
}

export function Marquee({ items }) {
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-y border-line bg-void py-6 md:py-8" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {row.concat(row).map((item, i) => (
          <span key={i} className="flex shrink-0 items-center gap-10">
            <span className={`display text-4xl md:text-6xl ${i % 2 ? 'outline-text' : 'text-ink'}`}>{item}</span>
            <span className="text-2xl text-muted">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
