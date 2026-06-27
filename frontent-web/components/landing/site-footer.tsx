import { MetatronCube } from '@/components/sacred-geometry'

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-gold/10 px-6 py-14">
      <MetatronCube
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 text-gold/5"
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
        <p className="font-display text-2xl font-light tracking-wide text-gold-bright">
          Intention
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 font-sans text-sm text-star-dim">
          <a href="#" className="transition-colors hover:text-gold-bright">
            Hakkımızda
          </a>
          <a href="#" className="transition-colors hover:text-gold-bright">
            Gizlilik
          </a>
          <a href="#" className="transition-colors hover:text-gold-bright">
            İletişim
          </a>
          <a href="#" className="transition-colors hover:text-gold-bright">
            Instagram
          </a>
        </nav>
        <p className="font-sans text-xs text-star-faint">
          Biz BİRİZ ve BAĞLIYIZ.
        </p>
      </div>
    </footer>
  )
}
