'use client'

import { useEffect, useState } from 'react'
import { msToParts, nextRitual } from '@/lib/ritual'
import { AnimatePresence, motion } from 'motion/react'

function Digit({ value }: { value: string }) {
  return (
    <span className="relative inline-block w-[1.1ch] text-center tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export function CountdownTimer({
  className = '',
  targetMs,
}: {
  className?: string
  targetMs?: number
}) {
  const [target, setTarget] = useState<number | null>(null)
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const t = targetMs ?? nextRitual().date.getTime()
    setTarget(t)
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [targetMs])

  if (target === null || now === null) {
    return (
      <span className={`font-display tabular-nums ${className}`} suppressHydrationWarning>
        --:--:--
      </span>
    )
  }

  const { h, m, s } = msToParts(target - now)
  return (
    <span className={`inline-flex items-baseline font-display tabular-nums ${className}`}>
      <Digit value={h[0]} />
      <Digit value={h[1]} />
      <span className="px-0.5 opacity-50">:</span>
      <Digit value={m[0]} />
      <Digit value={m[1]} />
      <span className="px-0.5 opacity-50">:</span>
      <Digit value={s[0]} />
      <Digit value={s[1]} />
    </span>
  )
}
