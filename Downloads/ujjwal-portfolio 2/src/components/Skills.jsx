import { skills } from '../data/skills'
import { MaskHeading, Reveal, SectionLabel } from './ui'

export default function Skills() {
  return (
    <section id="skills" className="section-pad border-y border-line bg-void">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <SectionLabel index="04">Capabilities</SectionLabel>
            </Reveal>
            <MaskHeading
              className="mt-8 text-[clamp(3rem,7.5vw,7rem)]"
              lines={['MY EDITING', { text: 'SKILLS.', accent: true }]}
            />
            <Reveal as="p" delay={150} className="mt-8 max-w-sm text-ink">
              From the first cut to the final export — the craft behind every frame.
            </Reveal>
          </div>
        </div>

        <ul className="lg:col-span-7">
          {skills.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 60}>
              <div className="group relative flex items-start gap-6 overflow-hidden border-t border-line py-8 last:border-b md:gap-10 md:py-10">
                <span className="absolute inset-0 -z-0 origin-left scale-x-0 bg-muted/10 transition-transform duration-700 ease-out group-hover:scale-x-100" />
                <span className="relative z-10 pt-2 font-mono text-xs tracking-[0.2em] text-ink">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="relative z-10 flex-1">
                  <h3 className="display text-4xl transition-transform duration-500 group-hover:translate-x-3 md:text-6xl">
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-md text-ink transition-colors duration-300 group-hover:text-ink">{s.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
