'use client'

import { RitualCard } from '@/components/ui/ritual-card'
import { sacredButtonClass } from '@/components/ui/sacred-button'
import { FlowerOfLife } from '@/components/sacred-geometry'

export function Pricing({ onStart }: { onStart: () => void }) {
  return (
    <div className="mx-auto w-full max-w-md">
      <RitualCard bordered glow="gold" corners className="text-center">
        <p className="font-ritual text-xs uppercase tracking-ritual text-gold-bright">
          Alma Verme Dengesi
        </p>
        <div className="my-6 flex items-baseline justify-center gap-1">
          <span className="font-display text-7xl font-light text-star">$1</span>
        </div>
        <p className="mx-auto max-w-xs font-sans text-sm leading-relaxed text-star-dim">
          Sembolik bir katkı, sistemin sürdürülebilirliği için. Abonelik yok.
          Belirli günlerde{' '}
          <span className="text-cyan-bright">“Dünya Şifası”</span> herkese
          ücretsiz.
        </p>
        <button
          type="button"
          onClick={onStart}
          className={`${sacredButtonClass('solid')} mt-8`}
        >
          Niyet Etmeye Başla
        </button>
        <FlowerOfLife className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 text-gold/5" />
      </RitualCard>
    </div>
  )
}
