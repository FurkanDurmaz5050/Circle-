"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import { Bell, Globe, Heart, Lock, Info, LogOut, ChevronRight, Link2, Leaf, Sparkles, Flame, X } from "lucide-react"
import { useIntention } from "@/lib/store"
import { RitualCard } from "@/components/ui/ritual-card"
import { GeometryDivider } from "@/components/ui/geometry-divider"
import { sacredButtonClass } from "@/components/ui/sacred-button"
import { cn } from "@/lib/utils"

export default function ProfilePage() {
  const { name, city, chainsJoined, wishesPlanted, lightSent, gratitude } = useIntention()
  const [support, setSupport] = useState(false)
  const color = "#d4af37"

  const stats = [
    { label: "Zincir", value: chainsJoined, icon: Link2 },
    { label: "Dilek", value: wishesPlanted, icon: Leaf },
    { label: "Şükür serisi", value: 11 + gratitude.length, icon: Flame },
    { label: "Gönderilen ışık", value: lightSent, icon: Sparkles },
  ]

  const settings = [
    { label: "Bildirimler", icon: Bell },
    { label: "Dil", icon: Globe, hint: "Türkçe" },
    { label: "Gizlilik", icon: Lock },
    { label: "Hakkımızda", icon: Info },
  ]

  return (
    <div className="flex flex-col gap-6">
      {/* identity */}
      <header className="flex flex-col items-center gap-4 pt-2 text-center">
        <div className="relative h-24 w-24">
          <svg viewBox="0 0 100 100" className="animate-slow-spin h-full w-full" fill="none" style={{ color }}>
            <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
            <polygon points="50,14 81,68 19,68" stroke="currentColor" strokeWidth="0.8" />
            <polygon points="50,86 19,32 81,32" stroke="currentColor" strokeWidth="0.8" />
            <circle cx="50" cy="50" r="22" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
          </svg>
          <span className="absolute inset-0 m-auto h-3 w-3 rounded-full" style={{ background: color, boxShadow: `0 0 16px ${color}` }} />
        </div>
        <div>
          <h1 className="font-display text-3xl font-semibold text-star">{name}</h1>
          <p className="mt-0.5 font-ritual text-[10px] uppercase tracking-ritual text-star-faint">{city}</p>
        </div>
      </header>

      {/* stats */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <RitualCard key={label} className="flex flex-col gap-2 p-4">
            <Icon className="h-5 w-5 text-gold-bright" strokeWidth={1.5} />
            <span className="font-display text-2xl font-semibold text-star">{value.toLocaleString("tr-TR")}</span>
            <span className="font-ritual text-[9px] uppercase tracking-ritual text-star-faint">{label}</span>
          </RitualCard>
        ))}
      </div>

      {/* support */}
      <RitualCard glow="gold" bordered corners className="flex flex-col items-center gap-2 text-center">
        <p className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Alma Verme Dengesi</p>
        <p className="font-display text-4xl font-semibold text-gold-bright">$1</p>
        <p className="text-sm leading-relaxed text-star-dim">
          Sembolik bir katkı, sistemin sürdürülebilirliği için. Abonelik yok. Belirli günlerde Dünya Şifası herkese
          ücretsiz.
        </p>
        <button onClick={() => setSupport(true)} className={cn(sacredButtonClass("solid"), "mt-2")}>
          Destek Ol
        </button>
      </RitualCard>

      <GeometryDivider />

      {/* settings */}
      <section className="overflow-hidden rounded-2xl border border-white/5 bg-indigo-deep/50">
        {settings.map(({ label, icon: Icon, hint }) => (
          <button key={label} className="flex w-full items-center gap-3 border-b border-white/5 px-4 py-3.5 text-left transition-colors last:border-0 hover:bg-white/[0.03]">
            <Icon className="h-[18px] w-[18px] text-star-dim" strokeWidth={1.6} />
            <span className="flex-1 text-sm text-star">{label}</span>
            {hint && <span className="text-xs text-star-faint">{hint}</span>}
            <ChevronRight className="h-4 w-4 text-star-faint" strokeWidth={1.6} />
          </button>
        ))}
        <Link href="/welcome" className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.03]">
          <LogOut className="h-[18px] w-[18px] text-star-faint" strokeWidth={1.6} />
          <span className="flex-1 text-sm text-star-dim">Çıkış</span>
        </Link>
      </section>

      <p className="pb-2 text-center font-display text-sm italic text-star-faint">
        Biz BİRİZ ve BAĞLIYIZ.
      </p>

      <AnimatePresence>
        {support && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSupport(false)}
            className="fixed inset-0 z-[80] flex items-end justify-center bg-void/70 px-5 pb-6 backdrop-blur-sm sm:items-center"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md"
            >
              <RitualCard glow="gold" bordered className="flex flex-col items-center gap-3 text-center">
                <button onClick={() => setSupport(false)} aria-label="Kapat" className="absolute right-4 top-4 text-star-faint hover:text-star-dim">
                  <X className="h-5 w-5" strokeWidth={1.6} />
                </button>
                <Heart className="h-8 w-8 text-gold-bright" strokeWidth={1.4} />
                <p className="font-display text-2xl font-semibold text-star">Teşekkürler, {name}.</p>
                <p className="text-sm leading-relaxed text-star-dim">
                  Katkın, bu zincirin canlı kalmasına yardım ediyor. Verdiğin, çoğalıp sana dönecek.
                </p>
              </RitualCard>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
