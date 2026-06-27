"use client"

import { useState } from "react"
import { motion } from "motion/react"
import { Sunrise, Sunset, Bell } from "lucide-react"
import { useIntention } from "@/lib/store"
import { RitualCard } from "@/components/ui/ritual-card"
import { FrequencyPlayer } from "@/components/ui/frequency-player"
import { GeometryDivider } from "@/components/ui/geometry-divider"
import { cn } from "@/lib/utils"

const DAWN = "Yeni bir gün, yeni bir nefes. Bugün olduğum kişiyle barışığım; önümdeki saatler bana açılıyor."
const DUSK = "Günü olduğu gibi bırakıyorum. Yaptıklarım yeterliydi. Şimdi dinlenmeye, şükretmeye ve bırakmaya izin veriyorum."

export default function RitualsPage() {
  const [auto, setAuto] = useState(true)
  const hour = new Date().getHours()
  const isDawnTime = hour < 14

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-col items-center gap-2 text-center">
        <p className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Sabah & Akşam</p>
        <h1 className="font-display text-3xl font-semibold text-star">Günün iki eşiği</h1>
        <p className="mt-1 flex items-center gap-3 font-ritual text-[10px] uppercase tracking-ritual text-star-dim">
          <span className="flex items-center gap-1.5">
            <Sunrise className="h-3.5 w-3.5 text-gold-bright" strokeWidth={1.6} /> 05:47
          </span>
          <span className="text-star-faint">·</span>
          <span className="flex items-center gap-1.5">
            <Sunset className="h-3.5 w-3.5 text-violet" strokeWidth={1.6} /> 20:23
          </span>
        </p>
      </header>

      <button
        onClick={() => setAuto((a) => !a)}
        className="flex items-center justify-between rounded-2xl border border-star-faint/15 bg-star/[0.03] px-4 py-3"
      >
        <span className="flex items-center gap-2.5 text-sm text-star-dim">
          <Bell className="h-4 w-4 text-gold-bright" strokeWidth={1.6} />
          Otomatik hatırlatma
        </span>
        <span className={cn("relative h-6 w-11 rounded-full transition-colors duration-300", auto ? "bg-gold" : "bg-star-faint/30")}>
          <motion.span layout className="absolute top-0.5 h-5 w-5 rounded-full bg-void" animate={{ left: auto ? 22 : 2 }} transition={{ type: "spring", stiffness: 500, damping: 32 }} />
        </span>
      </button>

      <RitualBlock
        kind="dawn"
        active={isDawnTime}
        title="Şafak Olumlaması"
        time="05:47"
        text={DAWN}
        hz="432 Hz"
      />

      <GeometryDivider />

      <RitualBlock
        kind="dusk"
        active={!isDawnTime}
        title="Akşam Olumlaması"
        time="20:23"
        text={DUSK}
        hz="396 Hz"
      />
    </div>
  )
}

function RitualBlock({
  kind,
  active,
  title,
  time,
  text,
  hz,
}: {
  kind: "dawn" | "dusk"
  active: boolean
  title: string
  time: string
  text: string
  hz: string
}) {
  const dawn = kind === "dawn"
  return (
    <RitualCard
      glow={active ? (dawn ? "gold" : "violet") : "none"}
      bordered={active}
      className="relative flex flex-col gap-4 overflow-hidden"
    >
      <span
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-30 blur-2xl"
        style={{ background: dawn ? "radial-gradient(circle, #E8B547, transparent)" : "radial-gradient(circle, #6B3F8C, transparent)" }}
      />
      <div className="relative flex items-center gap-3">
        <span
          className={cn(
            "flex h-12 w-12 items-center justify-center rounded-full",
            dawn ? "bg-gold/15 text-gold-bright" : "bg-violet/20 text-violet",
          )}
        >
          {dawn ? <Sunrise className="h-6 w-6" strokeWidth={1.4} /> : <Sunset className="h-6 w-6" strokeWidth={1.4} />}
        </span>
        <div>
          <p className="font-ritual text-[10px] uppercase tracking-ritual text-star-faint">{title}</p>
          <p className="font-display text-2xl font-semibold text-star">{time}</p>
        </div>
        {active && (
          <span className="ml-auto rounded-full border border-gold/30 px-2.5 py-1 font-ritual text-[8px] uppercase tracking-ritual text-gold-bright">
            Şimdi
          </span>
        )}
      </div>
      <p className="relative text-pretty font-display text-lg italic leading-relaxed text-star">{`"${text}"`}</p>
      <FrequencyPlayer duration={60} frequency={hz} label={dawn ? "Şafak frekansı" : "Akşam frekansı"} />
    </RitualCard>
  )
}
