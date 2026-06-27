"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import { ArrowRight, Heart, Leaf, X } from "lucide-react"
import { useIntention } from "@/lib/store"
import { CountdownTimer } from "@/components/ui/countdown-timer"
import { RitualCard } from "@/components/ui/ritual-card"
import { GeometryDivider } from "@/components/ui/geometry-divider"
import { MysticTextarea } from "@/components/ui/mystic-input"
import { sacredButtonClass } from "@/components/ui/sacred-button"
import { FrequencyPlayer } from "@/components/ui/frequency-player"
import { ChainVisualizer } from "@/components/visualizers/chain-visualizer"
import { LiveCounter } from "@/components/ui/animated-counter"
import { StarField } from "@/components/visualizers/star-field"
import { FlowerOfLife } from "@/components/sacred-geometry"
import { cn } from "@/lib/utils"

type Phase = "draft" | "ready" | "active" | "sealed"
const MAX = 280

export default function ChainPage() {
  const { draftIntention, setDraftIntention, joinChain } = useIntention()
  const [text, setText] = useState(draftIntention)
  const [phase, setPhase] = useState<Phase>("draft")

  function prepare() {
    setDraftIntention(text.trim())
    setPhase("ready")
  }

  function begin() {
    setPhase("active")
  }

  function seal() {
    joinChain()
    setPhase("sealed")
  }

  // Active + sealed take over the full screen (no app chrome around them)
  if (phase === "active") return <ActiveChain text={text} onComplete={seal} onAbort={() => setPhase("ready")} />
  if (phase === "sealed") return <SealedChain onClose={() => setPhase("draft")} />

  return (
    <div className="flex flex-col gap-7">
      <header className="flex flex-col items-center gap-2 text-center">
        <p className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Niyet Zinciri</p>
        <h1 className="font-display text-3xl font-semibold text-star">Bir sonraki halka sensin</h1>
      </header>

      <RitualCard glow="gold" bordered corners className="text-center">
        <p className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70">Zincir kurulana kadar</p>
        <CountdownTimer className="mt-3 block text-glow-gold text-4xl font-semibold text-gold-bright" />
        <GeometryDivider className="my-4" />
        <p className="text-sm leading-relaxed text-star-dim">
          Şu an{" "}
          <span className="font-medium text-cyan-bright">
            <LiveCounter base={12847} />
          </span>{" "}
          kardeş niyetini hazırlıyor
        </p>
      </RitualCard>

      <AnimatePresence mode="wait">
        {phase === "draft" ? (
          <motion.div
            key="draft"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-col gap-2">
              <p className="font-ritual text-[10px] uppercase tracking-ritual text-cyan-ether/70">Niyetini yaz</p>

              {/* Kolektif Zincir bilgi kartı */}
              <div
                className="bg-card-mystic mb-6 rounded-[16px] p-5 sm:p-6"
                style={{ border: "1px solid rgba(212, 175, 55, 0.25)" }}
              >
                <FlowerOfLife className="h-6 w-6 text-gold opacity-70" />
                <p className="mt-3 font-display text-[15px] italic leading-[1.7] text-star-dim sm:text-[16px]">
                  Burada, Kolektif Zincir&apos;de her niyet,{" "}
                  <span className="text-gold">evrensel iyiliğe ve sevgiye</span> hizmet eder. Niyetini
                  mühürlerken <span className="text-gold">kalbindeki ışığı</span> hatırla; çünkü burada
                  paylaşılan her dilek, sadece senin değil, bütünün huzuru içindir.{" "}
                  <span className="text-gold">
                    Yolu sevgiye ve iyiye gitmeyen niyet, zincirimizle buluşamaz.
                  </span>
                </p>
              </div>

              <MysticTextarea
                value={text}
                onChange={(e) => setText(e.target.value.slice(0, MAX))}
                placeholder="Kalbinden geçeni yaz..."
                rows={5}
                autoFocus
              />
              <div className="flex items-center justify-between px-1">
                <span className="text-xs text-star-faint">Tek bir dilek, saf bir niyet</span>
                <span className="font-display tabular-nums text-xs text-star-faint">
                  {text.length}/{MAX}
                </span>
              </div>
            </div>
            <button
              onClick={prepare}
              disabled={text.trim().length === 0}
              className={cn(sacredButtonClass("solid"), "w-full disabled:opacity-30")}
            >
              Niyetimi Hazırla
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="ready"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="flex flex-col gap-4"
          >
            <motion.div
              animate={{ borderColor: ["rgba(212,175,55,0.25)", "rgba(212,175,55,0.6)", "rgba(212,175,55,0.25)"] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="rounded-2xl border bg-gold/[0.06] p-4 text-center"
            >
              <p className="font-ritual text-[10px] uppercase tracking-ritual text-gold-bright">10 dakika kaldı</p>
              <p className="mt-1 text-sm text-star-dim">Kalbini hazırla. Nefesini yavaşlat.</p>
            </motion.div>

            <RitualCard className="text-center">
              <p className="font-ritual text-[10px] uppercase tracking-ritual text-star-faint">Mühürlenecek niyetin</p>
              <p className="mt-3 text-pretty font-display text-xl italic leading-relaxed text-star">
                {`"${text.trim()}"`}
              </p>
            </RitualCard>

            <motion.button
              onClick={begin}
              animate={{ boxShadow: ["0 0 0px rgba(212,175,55,0)", "0 0 32px rgba(212,175,55,0.5)", "0 0 0px rgba(212,175,55,0)"] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className={cn(sacredButtonClass("solid"), "w-full")}
            >
              Hazırım
            </motion.button>
            <button
              onClick={() => setPhase("draft")}
              className="font-ritual text-[11px] uppercase tracking-ritual text-star-faint"
            >
              Niyetimi düzenle
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ActiveChain({ text, onComplete, onAbort }: { text: string; onComplete: () => void; onAbort: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] flex flex-col bg-void"
    >
      <StarField density={0.9} />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(60% 50% at 50% 45%, rgba(30,37,87,0.6), transparent 70%)" }}
      />

      <button
        onClick={onAbort}
        aria-label="Sessizce çık"
        className="absolute right-5 top-6 z-10 text-star-faint transition-colors hover:text-star-dim"
      >
        <X className="h-5 w-5" strokeWidth={1.6} />
      </button>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="font-ritual text-[10px] uppercase tracking-ritual text-gold/70"
        >
          Zincir kuruluyor
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-2 text-center font-display text-lg italic text-star-dim"
        >
          <span className="text-cyan-bright">
            <LiveCounter base={12847} />
          </span>{" "}
          kardeş
        </motion.p>

        <ChainVisualizer isLive linkCount={11} height={180} className="my-6 w-full" />

        <RitualCard className="w-full max-w-sm bg-void/40 text-center">
          <p className="text-pretty font-display text-lg italic leading-relaxed text-star">{`"${text.trim()}"`}</p>
        </RitualCard>

        <div className="mt-8 w-full max-w-sm">
          <FrequencyPlayer duration={60} autoStart frequency="528 Hz" label="Şifa frekansı" onComplete={onComplete} />
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 px-8 pb-12 pt-6 text-center font-display text-[18px] italic leading-relaxed text-star"
      >
        Bu niyet, benim ve bütünün en yüksek hayrına ise gerçekleşsin. Değilse, onun yerine daha hayırlısı ve iyisi sevgiyle hayatıma aksın.
      </motion.p>
    </motion.div>
  )
}

function SealedChain({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-cosmos px-8 text-center"
    >
      <StarField density={0.5} />
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-gold/50 glow-gold"
      >
        <svg viewBox="0 0 100 100" className="h-14 w-14 text-gold-bright animate-slow-spin" fill="none">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" />
          <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
          <circle cx="50" cy="50" r="4" fill="currentColor" />
        </svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 flex flex-col items-center gap-3"
      >
        <h1 className="font-display text-4xl font-semibold text-glow-gold text-star">Mühürlendi.</h1>
        <p className="max-w-xs text-pretty leading-relaxed text-star-dim">
          Niyetin zincire eklendi. Bütünün hayrına dönüştü.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="relative z-10 mt-2 flex w-full max-w-sm flex-col gap-3"
      >
        <Link href="/app/tree" className={cn(sacredButtonClass("gold"), "w-full")}>
          <Leaf className="h-4 w-4" strokeWidth={1.8} />
          Dilek Ağacına Bağla
        </Link>
        <Link href="/app/globe" className={cn(sacredButtonClass("gold"), "w-full")}>
          <Heart className="h-4 w-4" strokeWidth={1.8} />
          Birine Işık Gönder
        </Link>
        <button onClick={onClose} className="mt-1 font-ritual text-[11px] uppercase tracking-ritual text-star-faint">
          Sessizce kapat
        </button>
      </motion.div>
    </motion.div>
  )
}
