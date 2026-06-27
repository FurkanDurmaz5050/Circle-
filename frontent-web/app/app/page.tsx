"use client"

import Link from "next/link"
import { motion } from "motion/react"
import { ArrowRight, Sparkles, Leaf, HandHeart, Globe2 } from "lucide-react"
import { useIntention } from "@/lib/store"
import { greeting } from "@/lib/ritual"
import { CountdownTimer } from "@/components/ui/countdown-timer"
import { LiveCounter } from "@/components/ui/animated-counter"
import { RitualCard } from "@/components/ui/ritual-card"
import { GeometryDivider } from "@/components/ui/geometry-divider"
import { sacredButtonClass } from "@/components/ui/sacred-button"

const AFFIRMATIONS = [
  "Bugün, var olmanın yeterli olduğunu hatırlıyorum.",
  "Nefesim beni şimdiki ana demirliyor.",
  "Verdiğim ışık, dünyayı dolaşıp bana dönüyor.",
  "Yalnız değilim; binlerce kalp benimle atıyor.",
  "İçimdeki sessizlik, en derin gücümdür.",
]

const QUICK = [
  { href: "/app/gratitude", label: "Şükür Günlüğü", icon: HandHeart, glow: "gold" as const },
  { href: "/app/tree", label: "Dilek Ağacı", icon: Leaf, glow: "cyan" as const },
  { href: "/app/affirmations", label: "Olumlamalar", icon: Sparkles, glow: "violet" as const },
  { href: "/app/healing", label: "Dünyaya Şifa", icon: Globe2, glow: "cyan" as const },
]

export default function AppHome() {
  const name = useIntention((s) => s.name)
  const day = new Date().getDate()
  const affirmation = AFFIRMATIONS[day % AFFIRMATIONS.length]

  return (
    <div className="flex flex-col gap-7">
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col gap-1"
      >
        <p className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">{greeting()}</p>
        <h1 className="font-display text-3xl font-semibold text-star">{name}</h1>
      </motion.header>

      {/* Next ritual */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
      >
        <RitualCard glow="gold" bordered corners className="text-center">
          <p className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Bir sonraki kolektif niyet</p>
          <CountdownTimer className="mt-3 block text-glow-gold text-4xl font-semibold text-gold-bright" />
          <GeometryDivider className="my-4" />
          <p className="text-sm leading-relaxed text-star-dim">
            Şu an{" "}
            <span className="font-medium text-cyan-bright">
              <LiveCounter base={12847} />
            </span>{" "}
            kişi zincire hazırlanıyor
          </p>
          <Link href="/app/chain" className={`${sacredButtonClass("solid")} mt-5 w-full`}>
            Zincire Katıl
            <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
          </Link>
        </RitualCard>
      </motion.div>

      {/* Daily affirmation */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <RitualCard className="text-center">
          <p className="font-ritual text-[10px] uppercase tracking-ritual text-cyan-ether/70">Günün olumlaması</p>
          <p className="mt-3 text-pretty font-display text-xl italic leading-relaxed text-star">
            {`"${affirmation}"`}
          </p>
        </RitualCard>
      </motion.div>

      {/* Quick actions */}
      <section className="flex flex-col gap-3">
        <h2 className="font-ritual text-[10px] uppercase tracking-ritual text-star-faint">Yolculuğun</h2>
        <div className="grid grid-cols-2 gap-3">
          {QUICK.map(({ href, label, icon: Icon, glow }, i) => (
            <motion.div
              key={href}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.05 }}
            >
              <Link href={href}>
                <RitualCard glow={glow} className="flex h-full flex-col gap-3 p-5 transition-transform hover:-translate-y-0.5">
                  <Icon className="h-6 w-6 text-gold-bright" strokeWidth={1.5} />
                  <span className="font-display text-base font-semibold leading-tight text-star">{label}</span>
                </RitualCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
