'use client'

import Link from 'next/link'
import { sacredButtonClass } from '@/components/ui/sacred-button'

/* Stilize Göbeklitepe madalyonu — dairesel çerçeve içinde iki T-şekilli taş sütun.
   className ile boyut dışarıdan ezilebilir (ör. hikaye sayfasında 3x büyük). */
export function GobekliMedallion({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className ?? 'h-32 w-32 sm:h-36 sm:w-36'}
      role="img"
      aria-label="Göbeklitepe T-şeklindeki taş sütunlar"
    >
      {/* dış madalyon halkası */}
      <circle
        cx="60"
        cy="60"
        r="56"
        fill="none"
        stroke="url(#gobekliGold)"
        strokeWidth="1.25"
        opacity="0.55"
      />
      <circle
        cx="60"
        cy="60"
        r="48"
        fill="none"
        stroke="var(--color-gold)"
        strokeWidth="0.6"
        opacity="0.25"
      />

      {/* zemin çizgisi */}
      <line
        x1="30"
        y1="86"
        x2="90"
        y2="86"
        stroke="var(--color-gold)"
        strokeWidth="1.1"
        opacity="0.6"
        strokeLinecap="round"
      />

      {/* sol T-sütun */}
      <g stroke="url(#gobekliGold)" strokeWidth="2.4" strokeLinecap="round" fill="none">
        <line x1="50" y1="46" x2="50" y2="86" />
        <line x1="40" y1="46" x2="60" y2="46" />
      </g>

      {/* sağ T-sütun */}
      <g stroke="url(#gobekliGold)" strokeWidth="2.4" strokeLinecap="round" fill="none">
        <line x1="74" y1="50" x2="74" y2="86" />
        <line x1="66" y1="50" x2="82" y2="50" />
      </g>

      <defs>
        {/* userSpaceOnUse şart: dikey/yatay çizgilerin sıfır-alanlı bbox'ı
            objectBoundingBox gradient'i ile görünmez olur */}
        <linearGradient
          id="gobekliGold"
          gradientUnits="userSpaceOnUse"
          x1="60"
          y1="40"
          x2="60"
          y2="90"
        >
          <stop offset="0%" stopColor="var(--color-gold-bright)" />
          <stop offset="100%" stopColor="var(--color-gold-soft)" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function Gobeklitepe() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
      <div className="relative">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 rounded-full bg-gold/10 blur-2xl"
        />
        <div className="animate-breathe">
          <GobekliMedallion />
        </div>
      </div>

      <p className="mt-7 font-ritual text-[11px] uppercase tracking-[0.34em] text-gold/70">
        12.000 Yıl Önce
      </p>

      <h2 className="mt-4 font-display text-2xl font-light italic leading-snug text-balance text-star sm:text-3xl">
        “İnsanlar şehirler kurmadan,
        <br className="hidden sm:block" /> devletler doğmadan önce{' '}
        <span className="text-gold-bright">bir araya geldi.</span>”
      </h2>

      <p className="mt-5 max-w-md font-sans text-sm leading-relaxed text-star-dim">
        Ortak bir niyet etrafında. Anadolu&apos;nun kalbinde, 12.000 yıl önce.
      </p>

      <Link href="/hikayemiz" className={sacredButtonClass('gold', 'mt-8')}>
        Hikayeyi Oku
        <span aria-hidden>→</span>
      </Link>
    </div>
  )
}
