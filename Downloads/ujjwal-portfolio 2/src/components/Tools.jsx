import { tools } from '../data/tools'
import { MaskHeading, Reveal, SectionLabel } from './ui'

export default function Tools() {
  return (
    <section id="tools" className="section-pad">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="05">Toolkit</SectionLabel>
        </Reveal>
        <MaskHeading
          className="mt-8 text-[clamp(3rem,8.5vw,8rem)]"
          lines={['SOFTWARE', { text: '& TOOLS.', outline: true }]}
        />

        <ul className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-3 lg:grid-cols-5">
          {tools.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 80} className="bg-void [&:last-child>div]:aspect-[2/1] last:col-span-2 lg:last:col-span-1 lg:[&:last-child>div]:aspect-square">
              <div className="group relative flex aspect-square flex-col items-center justify-center gap-6 p-6 transition-colors duration-500 hover:bg-muted/10">
                <span className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
                <span className="grid h-20 w-20 place-items-center rounded-2xl border border-line font-display text-4xl font-extrabold text-ink transition-all duration-500 group-hover:-translate-y-1 group-hover:rotate-[-4deg] group-hover:border-accent group-hover:bg-accent group-hover:text-void md:h-24 md:w-24 md:text-5xl">
                  {t.short}
                </span>
                <span className="text-center text-sm font-semibold uppercase tracking-[0.14em] text-ink group-hover:text-ink">
                  {t.name}
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
