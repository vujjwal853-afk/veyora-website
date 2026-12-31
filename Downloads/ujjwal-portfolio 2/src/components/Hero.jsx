import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { ArrowRight } from './Icons'
import { Button, MaskHeading, Timecode } from './ui'

export default function Hero() {
  const [ready, setReady] = useState(false)
  const content = useRef(null)
  const video = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 250)
    return () => clearTimeout(t)
  }, [])

  // Gentle parallax: video drifts slower than the page, content fades as you leave the hero.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const y = Math.min(window.scrollY, window.innerHeight)
      if (video.current) video.current.style.transform = `translate3d(0, ${y * 0.25}px, 0) scale(1.08)`
      if (content.current) content.current.style.opacity = String(1 - y / (window.innerHeight * 0.9))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="home" className="relative isolate min-h-[100svh] overflow-hidden bg-void">
      {/* Background showreel loop */}
      <video
        ref={video}
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30"
        style={{ transform: 'scale(1.08)' }}
        src={site.media.hero}
        poster={site.media.heroPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-void via-void/60 to-void/60" />
      <div className="grain pointer-events-none absolute inset-0 -z-10 overflow-hidden" />

      {/* Letterbox bars slide away on load */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-30 bg-void transition-[height] duration-[1800ms] ease-[cubic-bezier(0.7,0,0.2,1)]"
        style={{ height: ready ? 0 : '16vh' }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 bg-void transition-[height] duration-[1800ms] ease-[cubic-bezier(0.7,0,0.2,1)]"
        style={{ height: ready ? 0 : '16vh' }}
      />

      {/* Viewfinder HUD */}
      <div className="pointer-events-none absolute inset-x-0 top-24 z-20 hidden items-center justify-between px-6 font-mono text-[11px] uppercase tracking-[0.25em] text-ink md:flex md:px-12">
        <span className="flex items-center gap-3">
          <span className="h-2.5 w-2.5 animate-blink rounded-full bg-accent" />
          REC
        </span>
        <Timecode />
      </div>

      <div ref={content} className="container-x relative z-20 flex min-h-[100svh] flex-col justify-end px-6 pb-16 pt-40 md:px-12 md:pb-24">
        {site.availability && (
          <p
            className={`mb-6 flex w-fit items-center gap-3 rounded-full border border-line bg-void/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.25em] backdrop-blur transition-all duration-1000 ${
              ready ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-ink" />
            {site.availability} · {site.location}
          </p>
        )}

        <MaskHeading
          as="h1"
          trigger={ready}
          className="text-[clamp(3.1rem,11.5vw,10.5rem)]"
          lines={site.hero.headline}
        />

        <div
          className={`mt-10 flex flex-col gap-8 transition-all delay-700 duration-1000 md:mt-14 md:flex-row md:items-end md:justify-between ${
            ready ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="max-w-xl text-lg leading-relaxed text-ink md:text-xl">{site.hero.subheading}</p>
          <div className="flex flex-wrap gap-4">
            <Button href="#projects">
              Explore My Work <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button href="#contact" variant="ghost">
              Contact Me
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink lg:flex">
        Scroll
        <span className="h-8 w-px animate-float bg-gradient-to-b from-muted to-transparent" />
      </div>
    </section>
  )
}
