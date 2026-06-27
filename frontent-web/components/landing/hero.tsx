'use client'

import { ChainVisualizer } from '@/components/visualizers/chain-visualizer'

export function Hero() {
  return (
    <>
      {/* concentric halo rings */}
      <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="animate-slow-spin h-[640px] w-[640px] rounded-full border border-gold/10" />
        <div className="animate-slow-spin-rev absolute h-[460px] w-[460px] rounded-full border border-cyan-ether/10" />
        <div className="absolute h-[280px] w-[280px] rounded-full border border-violet/10" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="mb-7 font-ritual text-[11px] uppercase tracking-ritual text-gold/80">
          Kolektif Niyet · Dua · Bağ
        </p>

        <div className="mb-8 w-full max-w-xl">
          <ChainVisualizer linkCount={9} isLive height={120} />
        </div>

        <h1 className="font-display text-5xl font-semibold leading-[0.95] tracking-tight text-star text-balance sm:text-6xl md:text-7xl">
          Yalnız değilsin.
          <br />
          <span className="text-glow-gold text-gold-bright">Hiç olmadın.</span>
        </h1>

        <p className="mt-8 max-w-xl font-sans text-base leading-relaxed text-star-dim text-pretty sm:text-lg">
          Dünyanın dört bir yanından insanlarla aynı anda niyet et. Zincirin bir
          halkası ol.
        </p>
      </div>

      {/* softly pulsing scroll cue */}
      <div className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2">
        <div className="animate-scroll-cue flex flex-col items-center gap-2 text-gold">
          <span
            className="font-sans text-[12px] uppercase"
            style={{ letterSpacing: '0.15em' }}
          >
            Kaydır
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </>
  )
}
