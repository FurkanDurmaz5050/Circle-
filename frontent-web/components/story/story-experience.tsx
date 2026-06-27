'use client'

import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { StarField } from '@/components/visualizers/star-field'
import { GeometryDivider } from '@/components/ui/geometry-divider'
import { GobekliMedallion } from '@/components/landing/gobeklitepe'
import { SiteFooter } from '@/components/landing/site-footer'
import { sacredButtonClass } from '@/components/ui/sacred-button'

/* Viewport'a girince fade-in + hafif yukarı kayma. once: true ile tek sefer. */
function RevealParagraph({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.p>
  )
}

export function StoryExperience() {
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)

  // "Okumaya başla" işareti kullanıcı kaydırınca kaybolur.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goHome = () => router.push('/')

  return (
    // Bağımsız, doğal scroll'lu uzun-form layout — snap yok.
    <main className="bg-cosmos grain relative min-h-screen w-full overflow-x-hidden">
      <StarField />

      {/* Sol üst — geri dön */}
      <button
        type="button"
        onClick={goHome}
        className="fixed left-0 top-0 z-50 flex items-center gap-1.5 p-6 font-sans text-sm text-star-faint transition-colors hover:text-gold-bright"
      >
        <span aria-hidden>←</span> Geri
      </button>

      <div className="relative z-10">
        {/* ── Hero ───────────────────────────────────────────── */}
        <header className="bg-ancient grain relative flex min-h-[80vh] w-full flex-col items-center justify-center px-6 py-24 text-center">
          {/* Madalyon + concentric ring'ler */}
          <div className="relative flex items-center justify-center">
            <motion.div
              aria-hidden
              className="absolute inset-0 -z-10 m-auto h-72 w-72 rounded-full bg-gold/10 blur-3xl"
            />
            {/* dönen altın ring'ler */}
            <div
              aria-hidden
              className="animate-slow-spin pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-gold/30 sm:h-[400px] sm:w-[400px]"
            />
            <div
              aria-hidden
              className="animate-slow-spin-rev pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-gold/25 sm:h-[330px] sm:w-[330px]"
            />
            <div
              aria-hidden
              className="animate-slow-spin pointer-events-none absolute h-[224px] w-[224px] rounded-full border border-gold/20 sm:h-[260px] sm:w-[260px]"
            />
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="animate-breathe"
            >
              <GobekliMedallion className="h-48 w-48 sm:h-56 sm:w-56" />
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
            className="mt-12 font-ritual text-[11px] uppercase tracking-[0.34em] text-gold"
          >
            Bir Hikaye
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.6 }}
            className="mt-5 max-w-3xl text-balance font-display text-4xl font-light leading-tight text-star sm:text-6xl lg:text-7xl"
          >
            12.000 Yıl Öncesinden Bugüne
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.8 }}
            className="mt-5 font-display text-xl italic text-gold-soft sm:text-2xl"
          >
            Kolektif Niyetin İzinde
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-6 font-display text-xs italic text-star-faint"
          >
            ~3 dk okuma
          </motion.p>

          {/* Okumaya başla işareti — scroll'da kaybolur */}
          <div
            className="animate-scroll-cue pointer-events-none mt-14 flex flex-col items-center gap-2 font-sans text-xs uppercase tracking-[0.22em] text-star-faint transition-opacity duration-500"
            style={{ opacity: scrolled ? 0 : 1 }}
          >
            Okumaya başla
            <span aria-hidden className="text-base text-gold/70">
              ↓
            </span>
          </div>
        </header>

        {/* ── Okuma bölümü ───────────────────────────────────── */}
        <article className="mx-auto w-full max-w-[680px] px-6 pb-28 pt-24">
          {/* Paragraf 1 — drop-cap "1" */}
          <RevealParagraph className="story-body mb-8">
            <span className="float-left mr-3 mt-1 font-display font-semibold leading-none text-gold [font-size:5.5em]">
              1
            </span>
            994 yılında Şanlıurfa yakınlarında yapılan kazılar sırasında
            keşfedilen Göbeklitepe, insanlık tarihine dair bildiğimiz pek çok
            şeyi değiştirdi. Yaklaşık 12.000 yıl öncesine tarihlenen bu yapı,
            bugün bilinen en eski anıtsal tapınak ve buluşma alanlarından biri
            olarak kabul ediliyor. En şaşırtıcı yanı ise, piramitlerden yaklaşık
            7.000 yıl, Stonehenge&apos;den ise binlerce yıl daha eski olması.
          </RevealParagraph>

          {/* Paragraf 2 */}
          <RevealParagraph className="story-body mb-8">
            Göbeklitepe keşfedilmeden önce bilim insanları, insanların önce
            tarımı geliştirdiğini, köyler kurduğunu ve ancak daha sonra büyük
            inanç merkezleri inşa ettiğini düşünüyordu. Ancak Göbeklitepe bunun
            tam tersini gösterdi. Henüz şehirlerin, devletlerin ve yazının bile
            var olmadığı bir çağda, insanlar dev taş sütunlar dikmiş ve büyük
            yapılar inşa etmişti.
          </RevealParagraph>

          <GeometryDivider className="my-12 opacity-60" />

          {/* Paragraf 3 */}
          <RevealParagraph className="story-body mb-8">
            Bu nedenle birçok araştırmacı, insanları bir araya getiren gücün
            yalnızca hayatta kalma ihtiyacı olmadığını düşünüyor. Ortak inançlar,
            ortak ritüeller ve paylaşılan anlam arayışı, insanları binlerce yıl
            önce bile bir araya getirebiliyordu.
          </RevealParagraph>

          {/* Paragraf 4 — vurgu: sol altın çizgi, italic */}
          <RevealParagraph className="story-body story-emphasis mb-8 border-l-2 border-gold/60 pl-6 italic">
            Belki de bu yüzden Göbeklitepe yalnızca arkeolojik bir keşif değil;
            insan doğasına dair güçlü bir hatırlatmadır. İnsanlık tarihinin en
            eski dönemlerinde bile insanlar birlikte olmanın, ortak bir amaç
            etrafında toplanmanın ve kolektif bir bilinç oluşturmanın yollarını
            arıyordu.
          </RevealParagraph>

          <GeometryDivider className="my-12 opacity-60" />

          {/* Paragraf 5 — felsefi kapanış: daha büyük, italic */}
          <RevealParagraph className="story-body story-closing italic text-star">
            Bugün birlikte dua ettiğimizde, ortak bir niyet paylaştığımızda veya
            birbirimizin dileklerine &ldquo;amin&rdquo; dediğimizde, aslında
            binlerce yıldır süregelen çok eski bir insanlık geleneğinin parçası
            oluyoruz. Çünkü insanlar değişse de, birlikte umut etme ve ortak bir
            iyilik için bir araya gelme ihtiyacı hiç değişmedi.
          </RevealParagraph>
        </article>

        {/* ── Kapanış ────────────────────────────────────────── */}
        <section className="mx-auto flex w-full max-w-[680px] flex-col items-center px-6 pb-28 text-center">
          <GeometryDivider className="mb-10 w-full max-w-xs" />
          <p className="font-ritual text-xs uppercase tracking-[0.28em] text-gold">
            Bu Zincirin Bir Halkası Ol
          </p>
          <Link href="/" className={sacredButtonClass('solid', 'mt-8')}>
            Niyet Etmeye Başla
            <span aria-hidden>→</span>
          </Link>
          <button
            type="button"
            onClick={goHome}
            className={sacredButtonClass('ghost', 'mt-4')}
          >
            <span aria-hidden>←</span> Ana sayfaya dön
          </button>
        </section>

        <SiteFooter />
      </div>
    </main>
  )
}
