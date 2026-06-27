"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Heart, Sparkles, ChevronLeft, ChevronRight } from "lucide-react"
import { RitualCard } from "@/components/ui/ritual-card"
import { MysticInput } from "@/components/ui/mystic-input"
import { FrequencyPlayer } from "@/components/ui/frequency-player"
import { sacredButtonClass } from "@/components/ui/sacred-button"
import { cn } from "@/lib/utils"

type Mode = "personal" | "mood"

// A small templated "generator": picks affirmations woven around the topic.
function generate(topic: string): string[] {
  const t = topic.trim() || "bu an"
  return [
    `${capitalize(t)} karşısında sakinim; nefesim bana yol gösteriyor.`,
    `Bu duyguya yer açıyorum, ama onun esiri değilim. Ben ${t}'dan daha büyüğüm.`,
    `Her geçen gün ${t} üzerindeki gücüm artıyor. Güvendeyim, yeterliyim, bütünüm.`,
  ]
}

function capitalize(s: string) {
  return s.charAt(0).toLocaleUpperCase("tr-TR") + s.slice(1)
}

const MOODS = [
  { label: "Huzur", color: "#7FB3D5", hz: "432 Hz" },
  { label: "Güç", color: "#D4AF37", hz: "396 Hz" },
  { label: "Sevgi", color: "#9B59B6", hz: "528 Hz" },
  { label: "Şükran", color: "#E8B547", hz: "639 Hz" },
  { label: "Affediş", color: "#5BC0EB", hz: "741 Hz" },
  { label: "Bolluk", color: "#B8923A", hz: "888 Hz" },
  { label: "Şefkat", color: "#6B3F8C", hz: "639 Hz" },
  { label: "Cesaret", color: "#C0392B", hz: "417 Hz" },
] as const

export default function AffirmationsPage() {
  const [mode, setMode] = useState<Mode>("personal")

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col items-center gap-2 text-center">
        <p className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Olumlama</p>
        <h1 className="font-display text-3xl font-semibold text-star">Kelimeler kaderini şekillendirir</h1>
      </header>

      <div className="flex rounded-full border border-star-faint/20 p-1">
        {(["personal", "mood"] as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={cn(
              "relative flex-1 rounded-full py-2.5 font-ritual text-[10px] uppercase tracking-ritual transition-colors duration-300",
              mode === m ? "text-void" : "text-star-faint hover:text-star-dim",
            )}
          >
            {mode === m && (
              <motion.span layoutId="aff-tab" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 320, damping: 30 }} />
            )}
            <span className="relative z-10">{m === "personal" ? "Kişisel" : "Hissiyat"}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {mode === "personal" ? (
          <motion.div key="personal" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            <PersonalMode />
          </motion.div>
        ) : (
          <motion.div key="mood" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            <MoodMode />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function PersonalMode() {
  const [topic, setTopic] = useState("")
  const [cards, setCards] = useState<string[] | null>(null)
  const [idx, setIdx] = useState(0)
  const [faved, setFaved] = useState<Record<number, boolean>>({})

  function run() {
    if (!topic.trim()) return
    setCards(generate(topic))
    setIdx(0)
    setFaved({})
  }

  if (!cards) {
    return (
      <RitualCard glow="cyan" className="flex flex-col gap-4">
        <p className="font-display text-lg text-star">Hangi konuda olumlama almak istiyorsun?</p>
        <MysticInput
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="örn. iş anksiyetesi, öz güven, yas..."
          onKeyDown={(e) => e.key === "Enter" && run()}
        />
        <button onClick={run} disabled={!topic.trim()} className={cn(sacredButtonClass("solid"), "w-full disabled:opacity-30")}>
          <Sparkles className="h-4 w-4" strokeWidth={1.8} />
          Olumlamalarımı Oluştur
        </button>
        <p className="text-center text-xs text-star-faint">Sana özel 3 olumlama hazırlanacak.</p>
      </RitualCard>
    )
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-center gap-2">
        {cards.map((_, i) => (
          <span key={i} className={cn("h-1 rounded-full transition-all", i === idx ? "w-7 bg-gold" : "w-2.5 bg-star-faint/30")} />
        ))}
      </div>

      <div className="relative min-h-[200px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4 }}
          >
            <RitualCard glow="gold" bordered corners className="flex min-h-[200px] flex-col items-center justify-center gap-5 text-center">
              <p className="text-pretty font-display text-2xl italic leading-relaxed text-star">{`"${cards[idx]}"`}</p>
              <button
                onClick={() => setFaved((f) => ({ ...f, [idx]: !f[idx] }))}
                aria-label="Favorile"
                className={cn("transition-colors", faved[idx] ? "text-gold-bright" : "text-star-faint hover:text-star-dim")}
              >
                <Heart className="h-6 w-6" strokeWidth={1.5} fill={faved[idx] ? "currentColor" : "none"} />
              </button>
            </RitualCard>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between">
        <button
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          disabled={idx === 0}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-star-faint/20 text-star-dim transition-colors hover:border-star-faint/40 disabled:opacity-30"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
        </button>
        <FrequencyPlayer duration={30} frequency="528 Hz" label="Sesli dinle" className="flex-1 px-6" />
        <button
          onClick={() => setIdx((i) => Math.min(cards.length - 1, i + 1))}
          disabled={idx === cards.length - 1}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-star-faint/20 text-star-dim transition-colors hover:border-star-faint/40 disabled:opacity-30"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
        </button>
      </div>

      <button onClick={() => setCards(null)} className="font-ritual text-[11px] uppercase tracking-ritual text-star-faint">
        Başka bir konu
      </button>
    </div>
  )
}

function MoodMode() {
  const [active, setActive] = useState<(typeof MOODS)[number] | null>(null)

  if (active) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center gap-6">
        <div
          className="animate-breathe flex h-44 w-44 items-center justify-center rounded-full"
          style={{ background: `radial-gradient(circle, ${active.color}55, transparent 70%)` }}
        >
          <span className="font-display text-3xl font-semibold text-star">{active.label}</span>
        </div>
        <RitualCard className="w-full text-center">
          <p className="text-sm leading-relaxed text-star-dim">
            3 dakikalık bir yolculuk. Gözlerini kapat, nefesini bırak ve {active.label.toLocaleLowerCase("tr-TR")}{" "}
            hissinin seni doldurmasına izin ver.
          </p>
        </RitualCard>
        <FrequencyPlayer duration={180} frequency={active.hz} label={`${active.label} frekansı`} className="w-full" />
        <button onClick={() => setActive(null)} className="font-ritual text-[11px] uppercase tracking-ritual text-star-faint">
          Başka bir his seç
        </button>
      </motion.div>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-center text-sm text-star-dim">Hangi hissi hissetmek istiyorsun?</p>
      <div className="grid grid-cols-2 gap-3">
        {MOODS.map((m) => (
          <button
            key={m.label}
            onClick={() => setActive(m)}
            className="group relative overflow-hidden rounded-2xl border border-star-faint/15 bg-star/[0.03] p-5 text-left transition-all duration-300 hover:border-star-faint/40"
          >
            <span
              className="absolute -right-4 -top-4 h-16 w-16 rounded-full opacity-40 blur-xl transition-opacity group-hover:opacity-70"
              style={{ background: m.color }}
            />
            <span className="relative block font-display text-xl font-semibold text-star">{m.label}</span>
            <span className="relative mt-1 block font-ritual text-[9px] uppercase tracking-ritual text-star-faint">{m.hz}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
