import type { Metadata } from 'next'
import { DM_Sans, Bricolage_Grotesque } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
})

export const metadata: Metadata = {
  title: 'Rezeption24 – KI-Telefonassistent',
  description: 'Ihr KI-Telefonassistent – 24/7 erreichbar, intelligent, natürlich.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className={`${dmSans.variable} ${bricolage.variable} font-sans bg-bg text-white antialiased`}>
        {children}
      </body>
    </html>
  )
}
