import { cn } from '@/lib/utils'

export function GeometryDivider({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center justify-center gap-4 py-2', className)} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/40" />
      <svg viewBox="0 0 60 24" className="h-5 w-14 text-gold/70" fill="none">
        <circle cx="30" cy="12" r="6" stroke="currentColor" strokeWidth="0.7" />
        <circle cx="24" cy="12" r="6" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
        <circle cx="36" cy="12" r="6" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
        <circle cx="30" cy="12" r="1.4" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/40" />
    </div>
  )
}
