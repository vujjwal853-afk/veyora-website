import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { ExpandIcon, MuteIcon, PauseIcon, PlayIcon, VolumeIcon } from './Icons'
import { MaskHeading, Reveal, SectionLabel } from './ui'

const fmt = (s) => {
  if (!Number.isFinite(s)) return '0:00'
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
}

function ShowreelPlayer({ src, poster }) {
  const wrap = useRef(null)
  const vid = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(true)
  const [time, setTime] = useState(0)
  const [dur, setDur] = useState(0)
  const [fs, setFs] = useState(false)

  useEffect(() => {
    const onChange = () => setFs(Boolean(document.fullscreenElement || document.webkitFullscreenElement))
    document.addEventListener('fullscreenchange', onChange)
    document.addEventListener('webkitfullscreenchange', onChange)
    return () => {
      document.removeEventListener('fullscreenchange', onChange)
      document.removeEventListener('webkitfullscreenchange', onChange)
    }
  }, [])

  const toggle = () => {
    const v = vid.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  const toggleMute = () => {
    const v = vid.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }

  const toggleFullscreen = () => {
    const w = wrap.current
    const v = vid.current
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      ;(document.exitFullscreen || document.webkitExitFullscreen)?.call(document)
    } else if (w?.requestFullscreen) {
      w.requestFullscreen().catch(() => {})
    } else if (w?.webkitRequestFullscreen) {
      w.webkitRequestFullscreen()
    } else if (v?.webkitEnterFullscreen) {
      v.webkitEnterFullscreen() // iPhone Safari
    }
  }

  const seek = (e) => {
    const v = vid.current
    if (!v || !dur) return
    const r = e.currentTarget.getBoundingClientRect()
    v.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * dur
  }

  const onKeyBar = (e) => {
    const v = vid.current
    if (!v) return
    if (e.key === 'ArrowRight') v.currentTime = Math.min(dur, v.currentTime + 5)
    if (e.key === 'ArrowLeft') v.currentTime = Math.max(0, v.currentTime - 5)
  }

  return (
    <div
      ref={wrap}
      className="group relative aspect-video w-full overflow-hidden rounded-sm border border-line bg-black text-white"
    >
      <video
        ref={vid}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onClick={toggle}
        onPlay={() => {
          setPlaying(true)
          setStarted(true)
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        className={`h-full w-full cursor-pointer object-contain transition-transform duration-[1200ms] ease-out ${
          playing ? 'scale-100' : 'scale-100 group-hover:scale-[1.04]'
        }`}
      />

      {/* Cinematic framing: corner marks that tighten on hover */}
      {['left-4 top-4 border-l border-t', 'right-4 top-4 border-r border-t', 'bottom-4 left-4 border-b border-l', 'bottom-4 right-4 border-b border-r'].map(
        (c) => (
          <span
            key={c}
            className={`pointer-events-none absolute z-10 h-6 w-6 border-muted transition-all duration-500 group-hover:h-10 group-hover:w-10 group-hover:border-white ${c}`}
          />
        ),
      )}

      {/* Big play button */}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pause showreel' : 'Play showreel'}
        className={`absolute inset-0 z-10 grid place-items-center bg-gradient-to-t from-black/60 via-black/10 to-black/30 transition-opacity duration-500 ${
          playing ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
      >
        <span className="relative grid h-24 w-24 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:scale-110 md:h-32 md:w-32">
          <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.4s]" />
          <PlayIcon className="relative h-9 w-9 translate-x-0.5 md:h-12 md:w-12" />
        </span>
        <span className="absolute bottom-6 left-6 font-mono text-[11px] uppercase tracking-[0.3em] text-white md:bottom-8 md:left-8">
          {started ? 'Paused' : 'Play showreel'}
        </span>
      </button>

      {/* Controls */}
      <div
        className={`absolute inset-x-0 bottom-0 z-20 flex items-center gap-4 bg-gradient-to-t from-black/90 to-transparent px-4 pb-4 pt-12 transition-opacity duration-300 md:px-6 ${
          started ? 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100' : 'pointer-events-none opacity-0'
        } ${started && !playing ? '!opacity-100' : ''}`}
      >
        <button type="button" onClick={toggle} className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:text-muted" aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <span className="font-mono text-[11px] tabular-nums text-white">
          {fmt(time)} / {fmt(dur)}
        </span>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Seek"
          aria-valuemin={0}
          aria-valuemax={Math.round(dur)}
          aria-valuenow={Math.round(time)}
          onClick={seek}
          onKeyDown={onKeyBar}
          className="group/bar relative h-5 flex-1 cursor-pointer"
        >
          <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded bg-muted/60 transition-all group-hover/bar:h-[5px]">
            <div className="h-full rounded bg-white" style={{ width: `${dur ? (time / dur) * 100 : 0}%` }} />
          </div>
        </div>
        <button type="button" onClick={toggleMute} className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:text-muted" aria-label={muted ? 'Unmute' : 'Mute'}>
          {muted ? <MuteIcon /> : <VolumeIcon />}
        </button>
        <button type="button" onClick={toggleFullscreen} className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:text-muted" aria-label={fs ? 'Exit full screen' : 'Full screen'}>
          <ExpandIcon />
        </button>
      </div>

      {/* Full-screen shortcut, visible before playback too */}
      {!started && (
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label="Full screen"
          className="absolute right-6 top-6 z-20 grid h-11 w-11 place-items-center rounded-full border border-muted bg-black/40 opacity-0 backdrop-blur transition-all hover:border-white hover:bg-white hover:text-black group-hover:opacity-100 md:right-8 md:top-8"
        >
          <ExpandIcon className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

export default function Showreel() {
  return (
    <section id="showreel" className="section-pad relative border-y border-line bg-void">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal>
              <SectionLabel index="02">Showreel</SectionLabel>
            </Reveal>
            <MaskHeading className="mt-8 text-[clamp(3rem,8.5vw,8rem)]" lines={['MY BEST', { text: 'IN MOTION.', accent: true }]} />
          </div>
          <Reveal as="p" delay={150} className="max-w-sm text-ink">
            A highlight reel of my favourite edits. Press play, go full screen, and turn the sound up.
          </Reveal>
        </div>

        <Reveal>
          <ShowreelPlayer src={site.media.showreel} poster={site.media.showreelPoster} />
        </Reveal>
      </div>
    </section>
  )
}
