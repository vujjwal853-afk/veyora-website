import { site } from '../data/site'
import { MaskHeading, Reveal, SectionLabel } from './ui'

export default function About() {
  const { about } = site
  return (
    <section id="about" className="section-pad">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-7">
          <Reveal>
            <SectionLabel index="01">About</SectionLabel>
          </Reveal>
          <MaskHeading
            className="mt-8 text-[clamp(3rem,8.5vw,8rem)]"
            lines={[about.statement[0], { text: about.statement[1], outline: true }]}
          />
          <div className="mt-12 max-w-2xl space-y-6 text-lg leading-relaxed text-ink">
            {about.paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 100}>
                {p}
              </Reveal>
            ))}
          </div>
          <Reveal delay={200} className="mt-10 flex flex-wrap gap-3">
            {about.focus.map((f) => (
              <span
                key={f}
                className="rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-colors hover:border-accent hover:text-accent"
              >
                {f}
              </span>
            ))}
          </Reveal>
        </div>

        <Reveal delay={150} className="lg:col-span-5">
          <figure className="relative mx-auto max-w-md lg:ml-auto">
            {/* Film-frame portrait */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-line bg-panel">
              <img
                src={site.media.portrait}
                alt={`Portrait of ${site.name}`}
                className="h-full w-full object-cover grayscale transition-all duration-700 hover:scale-105 hover:grayscale-0"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
            </div>
            <span className="absolute -left-3 -top-3 h-8 w-8 border-l-2 border-t-2 border-accent" />
            <span className="absolute -bottom-3 -right-3 h-8 w-8 border-b-2 border-r-2 border-accent" />
            <figcaption className="mt-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-ink">
              <span>{site.name}</span>
              <span>{site.location}</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
