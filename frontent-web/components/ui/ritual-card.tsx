import { cn } from '@/lib/utils'
import type { ComponentProps } from 'react'

type RitualCardProps = ComponentProps<'div'> & {
  glow?: 'none' | 'gold' | 'cyan' | 'violet'
  bordered?: boolean
  corners?: boolean
}

export function RitualCard({
  className,
  glow = 'none',
  bordered = false,
  corners = false,
  children,
  ...props
}: RitualCardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl bg-indigo-deep/70 p-6 backdrop-blur-sm',
        bordered ? 'border border-gold/25' : 'border border-white/5',
        glow === 'gold' && 'glow-gold',
        glow === 'cyan' && 'glow-cyan',
        glow === 'violet' && 'glow-violet',
        className,
      )}
      {...props}
    >
      {corners && (
        <>
          <span className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l border-t border-gold/50" />
          <span className="pointer-events-none absolute right-0 top-0 h-4 w-4 border-r border-t border-gold/50" />
          <span className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b border-l border-gold/50" />
          <span className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b border-r border-gold/50" />
        </>
      )}
      {children}
    </div>
  )
}
