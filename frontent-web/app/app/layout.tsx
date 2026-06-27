import type { ReactNode } from "react"
import { StarField } from "@/components/visualizers/star-field"
import { BottomNav } from "@/components/app/bottom-nav"

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-cosmos relative min-h-dvh text-star">
      <StarField density={0.5} />
      <div className="relative z-10 mx-auto w-full max-w-md px-5 pb-28 pt-8">{children}</div>
      <BottomNav />
    </div>
  )
}
