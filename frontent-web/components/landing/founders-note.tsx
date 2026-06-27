'use client'

export function FoundersNote() {
  return (
    <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[0.8fr_1.2fr]">
      <div className="flex flex-col items-center text-center md:items-start md:text-left">
        <div
          aria-hidden
          className="relative flex h-36 w-36 items-center justify-center rounded-full border border-gold/20 bg-gradient-to-b from-indigo-glow/40 to-void/40"
        >
          <div className="h-24 w-24 rounded-full bg-gradient-to-b from-violet-deep/40 to-transparent blur-md" />
          <span className="absolute font-display text-6xl font-light text-gold/40">
            F
          </span>
        </div>
        <p className="mt-6 font-ritual text-[11px] uppercase tracking-ritual text-gold/70">
          Kurucunun Notu
        </p>
      </div>

      <div>
        <p className="font-display text-base italic leading-relaxed text-star-dim text-pretty sm:text-lg">
          <span className="float-left mr-3 mt-1 font-display text-5xl font-semibold not-italic leading-none text-gold-bright">
            B
          </span>
          en bu uygulamayı kolektif duanın, düşüncenin, birliğin gücüne olan
          inancımdan dolayı yapmak istedim. Bir sorunum vardı — kimseye
          anlatamadığım, hiçbir arkadaşımla, dostumla, hatta ailemle dahi
          paylaşamadığım. Benimle birlikte niyet edecek, amin diyecek insanlara
          ihtiyacım oldu. Bu uygulama o günün çaresizliğinin sonucudur.
          Kendimizi en yalnız hissettiğimiz anlarda dahi yalnız değiliz aslında.
          Çünkü biz{' '}
          <span className="not-italic text-gold-bright">BİRİZ</span> ve{' '}
          <span className="not-italic text-gold-bright">BAĞLIYIZ</span>.
        </p>
        <p className="mt-6 font-display text-2xl italic text-gold">— Funda</p>
      </div>
    </div>
  )
}
