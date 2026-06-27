"use client"

import { useMemo, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Flame, Plus, Sparkles } from "lucide-react"
import { useIntention, type GratitudeEntry } from "@/lib/store"
import { RitualCard } from "@/components/ui/ritual-card"
import { MysticTextarea } from "@/components/ui/mystic-input"
import { GeometryDivider } from "@/components/ui/geometry-divider"
import { sacredButtonClass } from "@/components/ui/sacred-button"
import { cn } from "@/lib/utils"

// derive a friendly streak from consecutive days present in entries
function streakOf(entries: GratitudeEntry[]) {
  if (entries.length === 0) return 0
  const days = new Set(entries.map((e) => new Date(e.date).toDateString()))
  let streak = 0
  const d = new Date()
  // allow today to be empty without breaking the streak
  if (!days.has(d.toDateString())) d.setDate(d.getDate() - 1)
  while (days.has(d.toDateString())) {
    streak++
    d.setDate(d.getDate() - 1)
  }
  return Math.max(streak, entries.length > 0 ? 1 : 0)
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("tr-TR", { day: "numeric", month: "long" })
}

export default function GratitudePage() {
  const { gratitude, addGratitude } = useIntention()
  const [text, setText] = useState("")
  const baseStreak = 11 // seeded ongoing practice
  const streak = baseStreak + streakOf(gratitude)

  const grouped = useMemo(() => gratitude, [gratitude])

  function add() {
    const t = text.trim()
    if (!t) return
    addGratitude(t)
    setText("")
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col items-center gap-2 text-center">
        <p className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Şükür Defteri</p>
        <h1 className="font-display text-3xl font-semibold text-star">Şükür frekansı yükseltir</h1>
        <span className="mt-1 flex items-center gap-2 rounded-full border border-gold/30 bg-gold/[0.06] px-4 py-1.5">
          <Flame className="h-4 w-4 text-gold-bright" strokeWidth={1.6} />
          <span className="font-ritual text-[10px] uppercase tracking-ritual text-gold-bright">{streak} gün üst üste</span>
        </span>
      </header>

      <RitualCard glow="gold" bordered className="flex flex-col gap-3">
        <p className="font-display text-lg text-star">Bugün ne için şükrediyorsun?</p>
        <MysticTextarea
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 280))}
          placeholder="Küçük bir an, bir nefes, bir yüz... her şey olabilir."
          rows={3}
        />
        <button onClick={add} disabled={!text.trim()} className={cn(sacredButtonClass("solid"), "w-full disabled:opacity-30")}>
          <Plus className="h-4 w-4" strokeWidth={2} />
          Şükrünü Ekle
        </button>
      </RitualCard>

      {gratitude.length === 0 ? (
        <p className="px-2 text-center text-sm leading-relaxed text-star-faint">
          Henüz bir şükrün yok. Her gün küçük bir şükür, kalbini hafifletir.
        </p>
      ) : (
        <section className="flex flex-col gap-1">
          <h2 className="px-1 font-ritual text-[10px] uppercase tracking-ritual text-star-faint">Geçmiş şükürlerin</h2>
          <div className="relative mt-2 flex flex-col gap-4 pl-5">
            <span className="absolute left-[3px] top-1 h-full w-px bg-gradient-to-b from-gold/40 to-transparent" />
            <AnimatePresence initial={false}>
              {grouped.map((e, i) => (
                <motion.div
                  key={e.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="relative"
                >
                  <span className="absolute -left-5 top-1.5 h-[7px] w-[7px] rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
                  <p className="font-ritual text-[9px] uppercase tracking-ritual text-star-faint">{fmtDate(e.date)}</p>
                  <p className="mt-1 border-b border-gold/15 pb-3 font-display text-lg leading-relaxed text-star">{e.text}</p>
                  {(i + 1) % 7 === 0 && (
                    <RitualCard glow="cyan" className="mt-4 flex items-center gap-3 p-4">
                      <Sparkles className="h-5 w-5 shrink-0 text-cyan-bright" strokeWidth={1.5} />
                      <p className="text-sm text-star-dim">
                        Bir haftadır şükür frekansındasın. Verdiğin dikkat, hayatına daha çok güzellik çekiyor.
                      </p>
                    </RitualCard>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>
      )}

      <GeometryDivider />
    </div>
  )
}
