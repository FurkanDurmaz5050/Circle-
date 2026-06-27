'use client'

import { useEffect, useRef, useState } from 'react'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  /** total length of the track in seconds */
  duration?: number
  label?: string
  /** hz label shown under the title, e.g. "528 Hz" */
  frequency?: string
  className?: string
  /** called once the track reaches its end */
  onComplete?: () => void
  autoStart?: boolean
}

// A self-contained, mock frequency player: circular progress + animated
// waveform. No real audio file is loaded — it simulates a tuned track so the
// ritual screens feel alive. (Real audio is wired later in the RN port.)
export function FrequencyPlayer({
  duration = 60,
  label = 'Frekans',
  frequency = '528 Hz',
  className,
  onComplete,
  autoStart = false,
}: Props) {
  const [playing, setPlaying] = useState(autoStart)
  const [muted, setMuted] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const completed = useRef(false)

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => {
      setElapsed((e) => {
        const next = e + 0.1
        if (next >= duration) {
          clearInterval(id)
          if (!completed.current) {
            completed.current = true
            onComplete?.()
          }
          setPlaying(false)
          return duration
        }
        return next
      })
    }, 100)
    return () => clearInterval(id)
  }, [playing, duration, onComplete])

  const progress = Math.min(1, elapsed / duration)
  const R = 54
  const C = 2 * Math.PI * R
  const remaining = Math.max(0, Math.ceil(duration - elapsed))
  const mm = String(Math.floor(remaining / 60)).padStart(2, '0')
  const ss = String(remaining % 60).padStart(2, '0')

  return (
    <div className={cn('flex flex-col items-center gap-5', className)}>
      <div className="relative h-36 w-36">
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
          <circle cx="60" cy="60" r={R} stroke="rgba(248,249,250,0.08)" strokeWidth="2" fill="none" />
          <circle
            cx="60"
            cy="60"
            r={R}
            stroke="url(#fp-grad)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)}
            style={{ transition: 'stroke-dashoffset 0.1s linear' }}
          />
          <defs>
            <linearGradient id="fp-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E8B547" />
              <stop offset="100%" stopColor="#5BC0EB" />
            </linearGradient>
          </defs>
        </svg>
        <button
          onClick={() => {
            if (elapsed >= duration) {
              completed.current = false
              setElapsed(0)
            }
            setPlaying((p) => !p)
          }}
          aria-label={playing ? 'Duraklat' : 'Oynat'}
          className={cn(
            'absolute inset-0 m-auto flex h-20 w-20 items-center justify-center rounded-full border border-gold/40 bg-void/60 text-gold-bright transition-all duration-300 hover:border-gold hover:shadow-[0_0_28px_rgba(212,175,55,0.4)]',
            playing && 'shadow-[0_0_28px_rgba(212,175,55,0.3)]',
          )}
        >
          {playing ? <Pause className="h-7 w-7" strokeWidth={1.6} /> : <Play className="ml-1 h-7 w-7" strokeWidth={1.6} />}
        </button>
      </div>

      <Waveform active={playing} />

      <div className="flex w-full items-center justify-between">
        <div>
          <p className="font-ritual text-[10px] uppercase tracking-ritual text-cyan-ether/70">{label}</p>
          <p className="font-display text-lg text-star">{frequency}</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="font-display tabular-nums text-lg text-star-dim">
            {mm}:{ss}
          </span>
          <button
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Sesi aç' : 'Sesi kapat'}
            className="text-star-faint transition-colors hover:text-star-dim"
          >
            {muted ? <VolumeX className="h-5 w-5" strokeWidth={1.6} /> : <Volume2 className="h-5 w-5" strokeWidth={1.6} />}
          </button>
        </div>
      </div>
    </div>
  )
}

function Waveform({ active }: { active: boolean }) {
  const bars = 32
  return (
    <div className="flex h-10 w-full items-center justify-center gap-[3px]" aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => {
        const center = Math.abs(i - bars / 2) / (bars / 2)
        const base = 0.25 + (1 - center) * 0.75
        return (
          <span
            key={i}
            className="w-[3px] rounded-full bg-gradient-to-t from-gold-soft to-cyan-bright"
            style={{
              height: `${base * 100}%`,
              opacity: active ? 0.9 : 0.3,
              animation: active ? `wave-pulse ${0.7 + (i % 5) * 0.18}s ease-in-out ${i * 0.03}s infinite` : 'none',
              transition: 'opacity 0.4s',
            }}
          />
        )
      })}
    </div>
  )
}
