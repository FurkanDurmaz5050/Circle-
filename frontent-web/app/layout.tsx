import type { Metadata, Viewport } from 'next'
import { Spectral, Cinzel, DM_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const spectral = Spectral({
  variable: '--font-spectral',
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

const cinzel = Cinzel({
  variable: '--font-cinzel',
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600'],
})

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500'],
})

export const metadata: Metadata = {
  title: 'Intention — Yalnız değilsin. Hiç olmadın.',
  description:
    'Dünyanın dört bir yanından insanlarla aynı anda niyet et. Kolektif duanın, düşüncenin, birliğin gücü. Zincirin bir halkası ol.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#0e0b2e',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="tr"
      className={`${spectral.variable} ${cinzel.variable} ${dmSans.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
