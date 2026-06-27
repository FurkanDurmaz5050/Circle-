'use client'

import { cn } from '@/lib/utils'
import type { ComponentProps } from 'react'

type Variant = 'gold' | 'ghost' | 'solid'

export function sacredButtonClass(variant: Variant = 'gold', className?: string) {
  return cn(
    'group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-ritual text-xs uppercase tracking-ritual transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50',
    variant === 'gold' &&
      'border border-gold/50 text-gold-bright hover:border-gold hover:shadow-[0_0_28px_rgba(212,175,55,0.35)] hover:-translate-y-px',
    variant === 'solid' &&
      'bg-gold text-void hover:bg-gold-bright hover:shadow-[0_0_32px_rgba(212,175,55,0.45)] hover:-translate-y-px',
    variant === 'ghost' &&
      'border border-star-faint/30 text-star-dim hover:border-star-dim/50 hover:text-star',
    className,
  )
}

type SacredButtonProps = ComponentProps<'button'> & { variant?: Variant }

export function SacredButton({ className, variant = 'gold', ...props }: SacredButtonProps) {
  return <button className={sacredButtonClass(variant, className)} {...props} />
}
