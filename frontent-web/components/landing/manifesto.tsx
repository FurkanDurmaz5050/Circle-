'use client'

const TIMES = [
  { time: '10:00', symbol: '☉', label: 'Şafak Niyeti' },
  { time: '15:00', symbol: '☾', label: 'Gündüz Zinciri' },
  { time: '21:00', symbol: '✧', label: 'Akşam Mührü' },
]

export function Manifesto() {
  return (
    <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
      <div className="order-2 md:order-1">
        <p className="font-ritual text-[11px] uppercase tracking-ritual text-gold/70">
          Manifesto
        </p>
        <p className="mt-5 font-sans text-base leading-relaxed text-star-dim">
          Birlikte ettiğimiz niyetin bir frekansı vardır. Aynı anda, aynı dilek
          için kalbini açan binlerce kardeşinle bir bütün olursun. Üç kutsal an,
          günü bir bilinç zincirine dönüştürür.
        </p>

        <div className="mt-8 grid grid-cols-3 gap-3">
          {TIMES.map((t) => (
            <div
              key={t.time}
              className="bg-card-mystic rounded-xl border border-gold/15 px-3 py-5 text-center transition-colors duration-300 hover:border-violet/40"
            >
              <div className="mb-2 text-2xl text-gold-bright">{t.symbol}</div>
              <div className="font-ritual text-base tracking-wide text-star">
                {t.time}
              </div>
              <div className="mt-1 font-sans text-[10px] uppercase tracking-wider text-star-faint">
                {t.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <blockquote className="order-1 md:order-2">
        <p className="font-display text-3xl font-light italic leading-snug text-gold-bright text-balance sm:text-4xl">
          “Kolektif duanın, düşüncenin, birliğin gücüne inanıyoruz.”
        </p>
      </blockquote>
    </div>
  )
}
