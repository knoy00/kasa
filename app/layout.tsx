import type { Metadata } from 'next'
import { Bricolage_Grotesque, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--ff-inter' })
const display = Bricolage_Grotesque({ subsets: ['latin', 'latin-ext'], variable: '--ff-display' })

export const metadata: Metadata = {
  title: 'Kasa · Speak Twi with your family, not just to them',
  description: 'Short daily Twi lessons with native speakers, built around the conversations you actually have. A concept app.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
