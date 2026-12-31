import { useRef } from 'react'
import { workflow } from '../data/workflow'
import { useElementProgress } from '../hooks/hooks'
import { MaskHeading, Reveal, SectionLabel } from './ui'

export default function Workflow() {
  const ref = useRef(null)
  const progress = useElementProgress(ref)

  return (
    <section id="workflow" ref={ref} className="section-pad relative overflow-hidden border-y border-line bg-void">
      <div className="container-x">
        <Reveal>
          <SectionLabel index="06">Process</SectionLabel>
        </Reveal>
        <MaskHeading
          className="mt-8 text-[clamp(3rem,8.5vw,8rem)]"
          lines={['MY CREATIVE', { text: 'WORKFLOW.', accent: true }]}
        />

        {/* Timeline ruler with a scroll-driven playhead */}
        <div className="relative mb-14 mt-20 hidden h-8 lg:block" aria-hidden="true">
          <div className="ruler absolute inset-0" />
          <div className="absolute inset-y-0 -top-2 w-px bg-accent" style={{ left: `${progress * 100}%` }}>
            <span className="absolute -left-[7px] -top-1 block h-0 w-0 border-x-[7px] border-t-[10px] border-x-transparent border-t-accent" />
          </div>
        </div>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:mt-0 lg:grid-cols-3">
          {workflow.map((w, i) => (
            <Reveal as="li" key={w.step} delay={(i % 3) * 90} className="bg-void">
              <div className="group relative h-full min-h-[300px] p-8 transition-colors duration-500 hover:bg-accent md:p-10">
                <span className="display outline-text block text-[7rem] leading-none transition-all duration-500 group-hover:[-webkit-text-stroke-color:#ffffff] md:text-[9rem]">
                  {w.step}
                </span>
                <h3 className="display mt-6 text-3xl transition-colors group-hover:text-void md:text-4xl">{w.title}</h3>
                <p className="mt-4 text-ink transition-colors group-hover:text-void">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
