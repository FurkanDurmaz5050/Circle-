import { cn } from '@/lib/utils'
import type { ComponentProps } from 'react'

export function MysticInput({ className, ...props }: ComponentProps<'input'>) {
  return (
    <input
      className={cn(
        'w-full border-0 border-b border-gold/30 bg-transparent px-1 py-2.5 font-sans text-star placeholder:text-star-faint focus:border-gold focus:outline-none focus:ring-0 transition-colors',
        className,
      )}
      {...props}
    />
  )
}

export function MysticTextarea({ className, ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      className={cn(
        'w-full resize-none rounded-xl border border-gold/20 bg-void/40 px-4 py-3 font-sans text-lg leading-relaxed text-star placeholder:text-star-faint focus:border-gold/60 focus:outline-none focus:shadow-[0_0_24px_rgba(212,175,55,0.12)] transition-all',
        className,
      )}
      {...props}
    />
  )
}
