"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Heart, Sparkles, MapPin, ArrowUpRight, Check } from "lucide-react"
import { useIntention } from "@/lib/store"
import { CITY_COORDS, RECEIVED, type LightType, type ReceivedLight } from "@/lib/mock"
import { GlobeLight } from "@/components/visualizers/globe-light"
import { RitualCard } from "@/components/ui/ritual-card"
import { sacredButtonClass } from "@/components/ui/sacred-button"
import { cn } from "@/lib/utils"

type Tab = "send" | "received"

export default function GlobePage() {
  const [tab, setTab] = useState<Tab>("send")

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col items-center gap-2 text-center">
        <p className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Niyetin Niyetimdir</p>
        <h1 className="font-display text-3xl font-semibold text-star">Işığını gönder</h1>
      </header>

      <div className="flex rounded-full border border-star-faint/20 p-1">
        {(["send", "received"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "relative flex-1 rounded-full py-2.5 font-ritual text-[10px] uppercase tracking-ritual transition-colors duration-300",
              tab === t ? "text-void" : "text-star-faint hover:text-star-dim",
            )}
          >
            {tab === t && (
              <motion.span layoutId="globe-tab" className="absolute inset-0 rounded-full bg-gold" transition={{ type: "spring", stiffness: 320, damping: 30 }} />
            )}
            <span className="relative z-10">{t === "send" ? "Gönder" : "Aldıkların"}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === "send" ? (
          <motion.div key="send" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            <SendTab />
          </motion.div>
        ) : (
          <motion.div key="received" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            <ReceivedTab />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function SendTab() {
  const { city, sendLight } = useIntention()
  const cities = Object.keys(CITY_COORDS).filter((c) => c !== city)
  const [target, setTarget] = useState<string | null>(null)
  const [type, setType] = useState<LightType>("Niyetin Niyetimdir")
  const [sent, setSent] = useState(false)

  function send() {
    sendLight()
    setSent(true)
  }

  return (
    <div className="flex flex-col gap-5">
      <GlobeLight fromCity={city} toCity={sent && target ? target : undefined} className="mx-auto w-full max-w-[300px]" />

      <p className="text-center text-sm text-star-dim">
        <span className="text-gold-bright">{city}</span>
        {target ? (
          <>
            {" "}→ <span className="text-cyan-bright">{target}</span>
          </>
        ) : (
          " · bir şehir seç"
        )}
      </p>

      {sent ? (
        <RitualCard glow="gold" bordered className="flex flex-col items-center gap-3 text-center">
          <Sparkles className="h-7 w-7 text-gold-bright" strokeWidth={1.4} />
          <p className="font-display text-xl text-star">Işığın yola çıktı.</p>
          <p className="text-sm text-star-dim">
            {target}&apos;e {type === "Niyetin Niyetimdir" ? "niyetin" : "kalbin"} ulaştı. Gönderdiğin ışık sana da geri
            gelecek.
          </p>
          <button
            onClick={() => {
              setSent(false)
              setTarget(null)
            }}
            className={cn(sacredButtonClass("gold"), "mt-1")}
          >
            Bir kişiye daha gönder
          </button>
        </RitualCard>
      ) : (
        <>
          <div className="-mx-1 flex flex-wrap gap-2">
            {cities.slice(0, 12).map((c) => (
              <button
                key={c}
                onClick={() => setTarget(c)}
                className={cn(
                  "rounded-full border px-3.5 py-2 text-xs transition-all duration-300",
                  target === c
                    ? "border-gold bg-gold/10 text-gold-bright"
                    : "border-star-faint/20 text-star-dim hover:border-star-faint/40",
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {(["Niyetin Niyetimdir", "Kalbim Seninle"] as LightType[]).map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-all duration-300",
                  type === t ? "border-gold bg-gold/10 glow-gold" : "border-star-faint/15 bg-star/[0.03] hover:border-star-faint/40",
                )}
              >
                <span className="block font-display text-base font-semibold text-star">{t}</span>
                <span className="mt-1 block text-xs text-star-faint">
                  {t === "Niyetin Niyetimdir" ? "Tüm enerjinle" : "Hafif bir dokunuş"}
                </span>
              </button>
            ))}
          </div>

          <button
            onClick={send}
            disabled={!target}
            className={cn(sacredButtonClass("solid"), "w-full disabled:opacity-30")}
          >
            <Heart className="h-4 w-4" strokeWidth={1.8} />
            Işığı Gönder
          </button>
          <p className="text-center text-xs italic text-star-faint">
            Başkasına gönderdiğin ışık sana da geri gelir.
          </p>
        </>
      )}
    </div>
  )
}

function ReceivedTab() {
  const [items, setItems] = useState<ReceivedLight[]>(RECEIVED)
  const [replied, setReplied] = useState<Record<string, boolean>>({})
  const sendLight = useIntention((s) => s.sendLight)

  if (items.length === 0) {
    return (
      <RitualCard className="text-center">
        <p className="text-sm text-star-dim">Henüz ışık almadın. İlk ışığı sen gönder.</p>
      </RitualCard>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((r) => (
        <RitualCard key={r.id} glow={r.type === "Niyetin Niyetimdir" ? "gold" : "cyan"} className="flex items-center gap-4 p-4">
          <span
            className={cn(
              "flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
              r.type === "Niyetin Niyetimdir" ? "bg-gold/15 text-gold-bright" : "bg-cyan-bright/15 text-cyan-bright",
            )}
          >
            <Sparkles className="h-5 w-5" strokeWidth={1.5} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 text-sm text-star">
              <MapPin className="h-3.5 w-3.5 text-star-faint" strokeWidth={1.6} />
              {r.fromName ? `${r.fromName} · ${r.fromCity}` : r.fromCity}
            </p>
            <p className="text-xs text-star-faint">
              {r.type} · {r.ago}
            </p>
          </div>
          <button
            onClick={() => {
              setReplied((p) => ({ ...p, [r.id]: true }))
              sendLight()
            }}
            disabled={replied[r.id]}
            className={cn(
              "flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 font-ritual text-[9px] uppercase tracking-ritual transition-all",
              replied[r.id]
                ? "border-cyan-bright/40 text-cyan-bright"
                : "border-gold/40 text-gold-bright hover:border-gold",
            )}
          >
            {replied[r.id] ? <Check className="h-3 w-3" strokeWidth={2} /> : <ArrowUpRight className="h-3 w-3" strokeWidth={2} />}
            {replied[r.id] ? "Gitti" : "Geri ışık"}
          </button>
        </RitualCard>
      ))}
    </div>
  )
}
