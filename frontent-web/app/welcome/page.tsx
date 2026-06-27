"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "motion/react"
import { StarField } from "@/components/visualizers/star-field"
import { SacredGeometry } from "@/components/sacred-geometry"
import { MysticInput } from "@/components/ui/mystic-input"
import { sacredButtonClass } from "@/components/ui/sacred-button"
import { GeometryDivider } from "@/components/ui/geometry-divider"
import { useIntention } from "@/lib/store"
import { cn } from "@/lib/utils"

const INTENTIONS = [
  { id: "peace", label: "İç Huzur", desc: "Zihnimi sakinleştirmek" },
  { id: "healing", label: "Şifa", desc: "Kendim ve sevdiklerim için" },
  { id: "gratitude", label: "Şükür", desc: "Sahip olduklarımı görmek" },
  { id: "connection", label: "Bağ", desc: "Yalnız olmadığımı hissetmek" },
  { id: "abundance", label: "Bolluk", desc: "Hayatıma akan bereket" },
  { id: "clarity", label: "Berraklık", desc: "Yolumu net görmek" },
]

const STEPS = 4

export default function WelcomePage() {
  const router = useRouter()
  const completeOnboarding = useIntention((s) => s.completeOnboarding)

  const [step, setStep] = useState(0)
  const [name, setName] = useState("")
  const [city, setCity] = useState("")
  const [selected, setSelected] = useState<string[]>([])

  function toggle(id: string) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  function next() {
    if (step < STEPS - 1) {
      setStep((s) => s + 1)
    } else {
      completeOnboarding({
        name: name.trim(),
        city: city.trim(),
        intentions: selected,
      })
      router.push("/app")
    }
  }

  const canProceed = step === 1 ? name.trim().length > 0 : step === 2 ? selected.length > 0 : true

  return (
    <main className="bg-cosmos relative flex min-h-dvh flex-col text-star">
      <StarField density={0.6} />
      <SacredGeometry className="opacity-30" />

      <div className="relative z-10 flex items-center justify-center gap-2 pt-10">
        {Array.from({ length: STEPS }).map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-1 rounded-full transition-all duration-500",
              i <= step ? "w-8 bg-gold" : "w-4 bg-star-faint/25",
            )}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-1 items-center justify-center px-6 py-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-md text-center"
          >
            {step === 0 && (
              <div className="flex flex-col items-center gap-6">
                <p className="font-ritual text-[11px] uppercase tracking-ritual text-gold/80">Hoş geldin</p>
                <h1 className="text-balance font-display text-4xl font-semibold leading-tight text-star">
                  Bir ritüele başlamak üzeresin
                </h1>
                <GeometryDivider />
                <p className="text-pretty leading-relaxed text-star-dim">
                  Niyet, sessizce evrene bıraktığın bir tohumdur. Burada o tohumu binlerce kalple birlikte
                  ekeceksin. Acele yok. Sadece nefes al.
                </p>
              </div>
            )}

            {step === 1 && (
              <div className="flex flex-col items-center gap-6">
                <p className="font-ritual text-[11px] uppercase tracking-ritual text-gold/80">
                  Sana nasıl hitap edelim?
                </p>
                <h2 className="text-balance font-display text-3xl font-semibold text-star">İsmin bir niyettir</h2>
                <GeometryDivider />
                <div className="flex w-full flex-col gap-4">
                  <MysticInput
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="İsmin ya da takma adın"
                    className="text-center"
                  />
                  <MysticInput
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Şehrin (örn. İstanbul)"
                    className="text-center"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col items-center gap-6">
                <p className="font-ritual text-[11px] uppercase tracking-ritual text-gold/80">Niyetini seç</p>
                <h2 className="text-balance font-display text-3xl font-semibold text-star">Kalbin neyi arıyor?</h2>
                <p className="text-sm text-star-faint">Birden fazla seçebilirsin</p>
                <div className="grid w-full grid-cols-2 gap-3">
                  {INTENTIONS.map((it) => {
                    const active = selected.includes(it.id)
                    return (
                      <button
                        key={it.id}
                        onClick={() => toggle(it.id)}
                        className={cn(
                          "rounded-2xl border p-4 text-left transition-all duration-300",
                          active
                            ? "border-gold bg-gold/10 glow-gold"
                            : "border-star-faint/15 bg-star/[0.03] hover:border-star-faint/40",
                        )}
                      >
                        <span className="block font-display text-lg font-semibold text-star">{it.label}</span>
                        <span className="mt-1 block text-xs leading-relaxed text-star-faint">{it.desc}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="flex flex-col items-center gap-6">
                <p className="font-ritual text-[11px] uppercase tracking-ritual text-gold/80">
                  Hazırsın, {name.trim() || "Yolcu"}
                </p>
                <h2 className="text-balance font-display text-3xl font-semibold leading-tight text-star">
                  Zincir seni bekliyor
                </h2>
                <GeometryDivider />
                <p className="text-pretty leading-relaxed text-star-dim">
                  Şu an dünyanın dört bir yanında binlerce kişi niyet ediyor. Bir sonraki kolektif niyet anında
                  sen de aralarında olacaksın.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-4 px-6 pb-12">
        <button
          onClick={next}
          disabled={!canProceed}
          className={cn(sacredButtonClass("solid"), "w-full max-w-md disabled:opacity-30")}
        >
          {step === STEPS - 1 ? "Ritüele Başla" : "Devam Et"}
        </button>
        {step > 0 && (
          <button
            onClick={() => setStep((s) => s - 1)}
            className="font-ritual text-[11px] uppercase tracking-ritual text-star-faint"
          >
            Geri
          </button>
        )}
      </div>
    </main>
  )
}
