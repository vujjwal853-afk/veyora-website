import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, CloseIcon } from './Icons'

export default function VideoModal({ project, onClose, onPrev, onNext }) {
  const closeBtn = useRef(null)
  const portrait = project.orientation === 'portrait'
  const ratio = portrait ? 9 / 16 : 16 / 9

  // Lock page scroll, focus the dialog, wire up the keyboard.
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev?.()
      if (e.key === 'ArrowRight') onNext?.()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, onPrev, onNext])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — video preview`}
      className="fade-in fixed inset-0 z-[90] flex items-center justify-center bg-void/95 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <button
        ref={closeBtn}
        type="button"
        onClick={onClose}
        aria-label="Close video"
        className="absolute right-4 top-4 z-10 grid h-12 w-12 place-items-center rounded-full border border-muted bg-void transition-colors hover:border-accent hover:bg-accent hover:text-void md:right-8 md:top-8"
      >
        <CloseIcon />
      </button>

      {onPrev && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onPrev()
          }}
          aria-label="Previous project"
          className="absolute left-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-muted bg-void transition-colors hover:border-accent hover:bg-accent hover:text-void md:left-8"
        >
          <ChevronLeft />
        </button>
      )}
      {onNext && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onNext()
          }}
          aria-label="Next project"
          className="absolute right-2 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-muted bg-void transition-colors hover:border-accent hover:bg-accent hover:text-void md:right-8"
        >
          <ChevronRight />
        </button>
      )}

      <div
        key={project.id}
        className="modal-in flex flex-col"
        style={{ width: `min(88vw, calc(72vh * ${ratio}))` }}
        onClick={(e) => e.stopPropagation()}
      >
        <video
          src={project.video}
          poster={project.poster}
          controls
          autoPlay
          playsInline
          loop
          controlsList="nodownload"
          className="w-full rounded-sm border border-line bg-black"
          style={{ aspectRatio: String(ratio) }}
        />
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-ink">{project.category}</p>
            <h3 className="display mt-1 text-2xl md:text-4xl">{project.title}</h3>
          </div>
        </div>
        {project.description && <p className="mt-2 max-w-xl text-sm text-ink">{project.description}</p>}
      </div>
    </div>
  )
}
