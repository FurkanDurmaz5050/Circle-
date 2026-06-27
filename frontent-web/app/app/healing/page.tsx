"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Globe2, Calendar, X } from "lucide-react"
import { RitualCard } from "@/components/ui/ritual-card"
import { GeometryDivider } from "@/components/ui/geometry-divider"
import { LiveCounter } from "@/components/ui/animated-counter"
import { FrequencyPlayer } from "@/components/ui/frequency-player"
import { sacredButtonClass } from "@/components/ui/sacred-button"
import { SacredGeometry } from "@/components/sacred-geometry"
import { StarField } from "@/components/visualizers/star-field"
import { cn } from "@/lib/utils"

// Mock calendar of upcoming world-healing days
const UPCOMING = [
  { date: "21 Haziran", label: "Yaz Gündönümü Şifası", soon: true },
  { date: "8 Temmuz", label: "Kolektif Kalp Açılışı" },
  { date: "8 Ağustos", label: "Aslan Kapısı (Lion's Gate)" },
  { date: "23 Eylül", label: "Sonbahar Ekinoksu Dengesi" },
]

export default function HealingPage() {
  const [joined, setJoined] = useState(false)
  // toggle to preview the "active day" takeover
  const [activeDay, setActiveDay] = useState(false)

  if (activeDay) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-7 bg-void px-7 text-center"
      >
        <StarField density={1} />
        <SacredGeometry className="opacity-40" />
        <button onClick={() => setActiveDay(false)} aria-label="Kapat" className="absolute right-5 top-6 z-10 text-star-faint hover:text-star-dim">
          <X className="h-5 w-5" strokeWidth={1.6} />
        </button>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="relative z-10 flex flex-col items-center gap-4">
          <p className="font-ritual text-[11px] uppercase tracking-ritual text-gold/80">Bugün</p>
          <h1 className="font-display text-5xl font-semibold text-glow-gold text-star">Dünya Şifası</h1>
          <p className="max-w-xs text-pretty leading-relaxed text-star-dim">
            Bugün dünyanın dört bir yanından milyonlar bir araya geliyor. Ücretsiz. Hep birlikte.
          </p>
        </motion.div>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="relative z-10 font-display text-4xl font-semibold text-cyan-bright">
          <LiveCounter base={2847193} />
        </motion.p>
        <p className="relative z-10 -mt-5 font-ritual text-[10px] uppercase tracking-ritual text-star-faint">kardeş şu an birlikte</p>

        {joined ? (
          <div className="relative z-10 w-full max-w-sm">
            <FrequencyPlayer duration={180} autoStart frequency="528 Hz" label="Kolektif şifa" />
          </div>
        ) : (
          <button onClick={() => setJoined(true)} className={cn(sacredButtonClass("solid"), "relative z-10 mt-2 px-12")}>
            Şifaya Katıl
          </button>
        )}
      </motion.div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col items-center gap-2 text-center">
        <p className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Dünya Şifası</p>
        <h1 className="font-display text-3xl font-semibold text-star">Hep birlikte iyileşiriz</h1>
      </header>

      <RitualCard className="flex flex-col items-center gap-3 text-center">
        <Globe2 className="h-8 w-8 text-cyan-ether" strokeWidth={1.3} />
        <p className="font-ritual text-[10px] uppercase tracking-ritual text-star-faint">Bugün bir Dünya Şifası günü değil</p>
        <p className="text-sm leading-relaxed text-star-dim">
          Belirli günlerde dünyanın her yerinden milyonlar aynı anda niyet eder. O gün geldiğinde burası bambaşka olacak.
        </p>
        <button onClick={() => setActiveDay(true)} className={cn(sacredButtonClass("ghost"), "mt-1")}>
          Şifa gününü önizle
        </button>
      </RitualCard>

      <GeometryDivider />

      <section className="flex flex-col gap-3">
        <h2 className="px-1 font-ritual text-[10px] uppercase tracking-ritual text-star-faint">Yaklaşan şifa günleri</h2>
        {UPCOMING.map((u) => (
          <RitualCard key={u.date} glow={u.soon ? "gold" : "none"} bordered={u.soon} className="flex items-center gap-4 p-4">
            <span className={cn("flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl border", u.soon ? "border-gold/40 text-gold-bright" : "border-star-faint/20 text-star-dim")}>
              <Calendar className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <div className="flex-1">
              <p className="font-display text-lg text-star">{u.label}</p>
              <p className="font-ritual text-[10px] uppercase tracking-ritual text-star-faint">{u.date}</p>
            </div>
            {u.soon && (
              <span className="rounded-full border border-gold/30 px-2.5 py-1 font-ritual text-[8px] uppercase tracking-ritual text-gold-bright">
                Yakında
              </span>
            )}
          </RitualCard>
        ))}
      </section>
    </div>
  )
}
