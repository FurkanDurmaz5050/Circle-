"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Sparkles, Globe2, Leaf, User } from "lucide-react"
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/app", label: "Ana", icon: Home },
  { href: "/app/rituals", label: "Ritüel", icon: Sparkles },
  { href: "/app/globe", label: "Küre", icon: Globe2 },
  { href: "/app/tree", label: "Ağaç", icon: Leaf },
  { href: "/app/profile", label: "Sen", icon: User },
]

export function BottomNav() {
  const pathname = usePathname()
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-gold/15 bg-void/85 backdrop-blur-xl">
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-2">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = href === "/app" ? pathname === "/app" : pathname.startsWith(href)
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                className={cn(
                  "flex flex-col items-center gap-1 py-3 transition-colors duration-300",
                  active ? "text-gold-bright" : "text-star-faint hover:text-star-dim",
                )}
              >
                <span
                  className={cn(
                    "flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300",
                    active && "bg-gold/15 shadow-[0_0_18px_rgba(212,175,55,0.35)]",
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                </span>
                <span className="font-ritual text-[9px] uppercase tracking-[0.15em]">{label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
