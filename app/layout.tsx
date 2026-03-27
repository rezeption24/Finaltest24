import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Rezeption24 – KI-Telefonassistent',
  description: 'Ihr KI-Telefonassistent – 24/7 erreichbar, natürlich und intelligent.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  )
}
