import { useCallback, useMemo, useRef, useState } from 'react'
import { categories, projects } from '../data/projects'
import { PlayIcon } from './Icons'
import { MaskHeading, Reveal, SectionLabel } from './ui'
import VideoModal from './VideoModal'

function ProjectCard({ project, index, onOpen }) {
  const vid = useRef(null)
  const portrait = project.orientation === 'portrait'

  const start = () => {
    const v = vid.current
    if (!v) return
    v.play().catch(() => {})
  }
  const stop = () => {
    const v = vid.current
    if (!v) return
    v.pause()
    v.currentTime = 0
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      onMouseEnter={start}
      onMouseLeave={stop}
      onFocus={start}
      onBlur={stop}
      aria-label={`Play ${project.title} — ${project.category}`}
      className="card-in group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-sm border border-line bg-panel text-left text-white transition-colors duration-300 hover:border-muted"
      style={{ '--d': `${(index % 6) * 70}ms`, aspectRatio: portrait ? '4 / 5' : '16 / 9' }}
    >
      <img
        src={project.poster}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
      />
      {/* Hover preview (loads only when hovered — keeps the page light) */}
      <video
        ref={vid}
        src={project.video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/30 transition-opacity duration-500 group-hover:from-black/80" />

      <span className="absolute left-5 top-5 font-mono text-[11px] tracking-[0.25em] text-white">
        {String(project.id).padStart(2, '0')}
      </span>

      <span className="absolute right-5 top-5 grid h-14 w-14 place-items-center rounded-full bg-white text-black shadow-lg transition-all duration-500 group-hover:scale-110 md:scale-90 md:opacity-80 md:group-hover:scale-110 md:group-hover:opacity-100">
        <PlayIcon className="h-5 w-5 translate-x-px" />
      </span>

      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-white">{project.category}</p>
        <h3 className="display mt-2 text-3xl transition-transform duration-500 group-hover:-translate-y-1 md:text-4xl">
          {project.title}
        </h3>
      </div>
      <span className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-white transition-transform duration-700 group-hover:scale-x-100" />
    </button>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [openId, setOpenId] = useState(null)

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  )
  const openIndex = visible.findIndex((p) => p.id === openId)

  const step = useCallback(
    (dir) => {
      if (!visible.length) return
      const next = (openIndex + dir + visible.length) % visible.length
      setOpenId(visible[next].id)
    },
    [openIndex, visible],
  )

  return (
    <section id="projects" className="section-pad">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <SectionLabel index="03">Selected work</SectionLabel>
            </Reveal>
            <MaskHeading className="mt-8 text-[clamp(3rem,8.5vw,8rem)]" lines={['MY', { text: 'PROJECTS.', accent: true }]} />
          </div>
          <Reveal as="p" delay={150} className="max-w-sm text-ink">
            Hover a thumbnail to preview the edit, then click or tap to watch it full-size.
          </Reveal>
        </div>

        {/* Category filter */}
        <Reveal className="-mx-6 mb-12 overflow-x-auto px-6 pb-2 md:mx-0 md:px-0">
          <div role="tablist" aria-label="Project categories" className="flex w-max gap-3 md:w-auto md:flex-wrap">
            {['All', ...categories].map((c) => {
              const on = filter === c
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={on}
                  type="button"
                  onClick={() => setFilter(c)}
                  className={`whitespace-nowrap rounded-full border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-all duration-300 ${
                    on ? 'border-accent bg-accent text-void' : 'border-line text-ink hover:border-ink hover:text-ink'
                  }`}
                >
                  {c}
                </button>
              )
            })}
          </div>
        </Reveal>

        {visible.length ? (
          <div key={filter} className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {visible.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} onOpen={(proj) => setOpenId(proj.id)} />
            ))}
          </div>
        ) : (
          <p className="py-20 text-center text-ink">No projects in this category yet.</p>
        )}
      </div>

      {openIndex >= 0 && (
        <VideoModal
          project={visible[openIndex]}
          onClose={() => setOpenId(null)}
          onPrev={visible.length > 1 ? () => step(-1) : undefined}
          onNext={visible.length > 1 ? () => step(1) : undefined}
        />
      )}
    </section>
  )
}
