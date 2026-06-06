import type { Metadata } from 'next'
import { JetBrains_Mono  } from 'next/font/google'
import './globals.css'
import { Providers } from '@/lib/providers'

/*
  Fonts via next/font — self-hosted at build time, no layout shift.
  - Plus Jakarta Sans -> body text  (exposes --font-jakarta)
  - Sora              -> headings   (exposes --font-sora)
  These variable names are referenced in globals.css @theme block.
*/
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});



export const metadata: Metadata = {
  title: 'ShipOrbit — Transparent Shipping for Indian Sellers',
  description:
    'Compare courier rates, book shipments, and track deliveries across carriers — with no hidden fees.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${jetbrains.variable} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
