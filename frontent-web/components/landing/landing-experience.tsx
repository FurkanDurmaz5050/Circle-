'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode, RefObject } from 'react'
import { useRouter } from 'next/navigation'
import { motion, useScroll, useTransform } from 'motion/react'
import { cn } from '@/lib/utils'
import { StarField } from '@/components/visualizers/star-field'
import { Hero } from './hero'
import { Manifesto } from './manifesto'
import { Gobeklitepe } from './gobeklitepe'
import { HowItWorks } from './how-it-works'
import { FoundersNote } from './founders-note'
import { Pricing } from './pricing'
import { SiteFooter } from './site-footer'

const SECTION_COUNT = 6
const INTRO_SEEN_KEY = 'intention_intro_seen'

function SnapSection({
  index,
  containerRef,
  register,
  className,
  shorter,
  children,
}: {
  index: number
  containerRef: RefObject<HTMLDivElement | null>
  register: (i: number, el: HTMLElement | null) => void
  className?: string
  shorter?: boolean
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    register(index, ref.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Fade + lift the inner content as the section enters the viewport.
  const { scrollYProgress } = useScroll({
    target: ref,
    container: containerRef,
    offset: ['start end', 'start start'],
  })
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1])
  const y = useTransform(scrollYProgress, [0, 1], [20, 0])

  return (
    <section ref={ref} className="relative w-full snap-start snap-always">
      <motion.div
        style={{ opacity, y }}
        className={cn(
          'relative flex w-full flex-col items-center justify-center px-6 py-20',
          shorter ? 'min-h-[70vh]' : 'min-h-screen',
          className,
        )}
      >
        {children}
      </motion.div>
    </section>
  )
}

export function LandingExperience() {
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)
  const sectionEls = useRef<(HTMLElement | null)[]>([])
  const [active, setActive] = useState(0)
  const [ready, setReady] = useState(false)

  const register = useCallback((i: number, el: HTMLElement | null) => {
    sectionEls.current[i] = el
  }, [])

  // Returning users skip straight to the app; new users see the full story.
  useEffect(() => {
    if (localStorage.getItem(INTRO_SEEN_KEY) === 'true') {
      router.replace('/app')
    } else {
      setReady(true)
    }
  }, [router])

  // Track the active section to drive the progress bar + skip link.
  useEffect(() => {
    if (!ready) return
    const root = containerRef.current
    if (!root) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const i = sectionEls.current.indexOf(entry.target as HTMLElement)
            if (i !== -1) setActive(i)
          }
        }
      },
      { root, threshold: 0.55 },
    )

    for (const el of sectionEls.current) {
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [ready])

  const handleStart = useCallback(() => {
    localStorage.setItem(INTRO_SEEN_KEY, 'true')
    router.push('/welcome')
  }, [router])

  // Avoid a flash of the intro while we resolve the redirect.
  if (!ready) {
    return <main className="bg-cosmos grain fixed inset-0" aria-hidden />
  }

  return (
    <main className="bg-cosmos grain relative h-screen overflow-hidden">
      <StarField />

      {/* top progress bar — 6 equal segments over a faint gold track */}
      <div
        aria-hidden
        className="fixed inset-x-0 top-0 z-50 flex h-0.5 w-full gap-px"
        style={{ background: 'rgba(212,175,55,0.1)' }}
      >
        {Array.from({ length: SECTION_COUNT }).map((_, i) => (
          <div
            key={i}
            className="h-full flex-1 transition-all duration-500"
            style={{
              backgroundColor:
                i === active
                  ? 'var(--color-gold-bright)'
                  : i < active
                    ? 'rgba(212,175,55,0.6)'
                    : 'transparent',
              boxShadow:
                i === active ? '0 0 8px rgba(232,181,71,0.85)' : 'none',
            }}
          />
        ))}
      </div>

      {/* skip link — hidden on section 1, fades in from section 2 onwards */}
      <button
        type="button"
        onClick={handleStart}
        className="fixed right-5 top-4 z-50 flex items-center gap-1.5 font-sans text-sm text-star-faint transition-opacity duration-[400ms] ease-out"
        style={{
          opacity: active === 0 ? 0 : 0.6,
          pointerEvents: active === 0 ? 'none' : 'auto',
        }}
      >
        Geç
        <span aria-hidden>→</span>
      </button>

      <div
        ref={containerRef}
        className="relative z-10 h-screen snap-y snap-mandatory overflow-y-scroll scroll-smooth"
      >
        <SnapSection index={0} containerRef={containerRef} register={register}>
          <Hero />
        </SnapSection>

        <SnapSection index={1} containerRef={containerRef} register={register}>
          <Manifesto />
        </SnapSection>

        <SnapSection
          index={2}
          containerRef={containerRef}
          register={register}
          shorter
          className="bg-ancient"
        >
          <Gobeklitepe />
        </SnapSection>

        <SnapSection index={3} containerRef={containerRef} register={register}>
          <HowItWorks />
        </SnapSection>

        <SnapSection index={4} containerRef={containerRef} register={register}>
          <FoundersNote />
        </SnapSection>

        <SnapSection index={5} containerRef={containerRef} register={register}>
          <div className="flex w-full max-w-md flex-col items-center gap-12">
            <Pricing onStart={handleStart} />
            <SiteFooter />
          </div>
        </SnapSection>
      </div>
    </main>
  )
}
