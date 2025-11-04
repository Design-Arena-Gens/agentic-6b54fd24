import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aaj ka hisaab kidhar gaya? - Inventory Management Solution',
  description: 'Stop the daily frustration of manual stock management',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
