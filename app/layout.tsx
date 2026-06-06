import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Sora } from 'next/font/google'
import './globals.css'
import { Providers } from '@/lib/providers'

/*
  Fonts via next/font — self-hosted at build time, no layout shift.
  - Plus Jakarta Sans -> body text  (exposes --font-jakarta)
  - Sora              -> headings   (exposes --font-sora)
  These variable names are referenced in globals.css @theme block.
*/
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ShipOrbit — Transparent Shipping for Indian Sellers',
  description:
    'Compare courier rates, book shipments, and track deliveries across carriers — with no hidden fees.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${jakarta.variable} ${sora.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
