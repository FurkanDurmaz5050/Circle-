'use client'

import { FlowerOfLife, SriYantra, MetatronCube } from '@/components/sacred-geometry'
import { Sparkles } from 'lucide-react'

const STEPS = [
  {
    n: '01',
    title: 'NIYET ET',
    desc: 'Bir tek dileğini yaz, kalbinden geçeni anlat.',
    Icon: FlowerOfLife,
  },
  {
    n: '02',
    title: 'ZINCIRE GIR',
    desc: 'Dünya genelinde aynı anda binlerce insanla aynı niyet.',
    Icon: MetatronCube,
  },
  {
    n: '03',
    title: 'FREKANSI HISSET',
    desc: '1 dakika dileğine uygun frekans dinle.',
    Icon: SriYantra,
  },
  {
    n: '04',
    title: 'BÜTÜNE GERI VER',
    desc: 'Niyetini başkasıyla paylaş, ışık gönder.',
    Icon: Sparkles,
  },
]

export function HowItWorks() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="mb-10 text-center">
        <p className="font-ritual text-[11px] uppercase tracking-ritual text-gold/70">
          Nasıl İşler
        </p>
        <h2 className="mt-4 font-display text-4xl font-medium text-star sm:text-5xl text-balance">
          Dört adımda bütünün bir parçası
        </h2>
      </div>

      <ul className="flex flex-col gap-4">
        {STEPS.map((s) => (
          <li
            key={s.n}
            className="bg-card-mystic group flex items-center gap-4 overflow-hidden rounded-2xl border border-gold/10 p-4 transition-colors duration-300 hover:border-violet/40"
          >
            <s.Icon className="h-11 w-11 shrink-0 text-gold/60 transition-colors group-hover:text-gold-bright" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-ritual text-sm uppercase tracking-ritual text-gold-bright">
                  {s.title}
                </h3>
                <span className="font-display text-3xl font-light leading-none text-gold/20">
                  {s.n}
                </span>
              </div>
              <p className="mt-1.5 font-sans text-sm leading-relaxed text-star-dim">
                {s.desc}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
