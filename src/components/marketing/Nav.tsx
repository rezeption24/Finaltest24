'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '/marketing/funktionen', label: 'Funktionen' },
  { href: '/marketing/setup', label: 'Setup' },
  { href: '/marketing/branchen', label: 'Branchen' },
  { href: '/marketing/preise', label: 'Preise' },
  { href: '/marketing/ueber-uns', label: 'Über uns' },
]

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/8 bg-bg/80 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-head font-bold text-xl flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-accent2 animate-pulse" />
          Rezeption24
        </Link>

        <ul className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                  pathname === l.href ? 'text-white' : 'text-white/50 hover:text-white hover:bg-white/5'
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/login" className="text-sm text-white/50 hover:text-white px-3 py-2 rounded-lg hover:bg-white/5 transition-colors">
            Kundenbereich
          </Link>
          <Link href="/marketing/kontakt" className="btn-primary text-sm px-5 py-2.5">
            Demo anfragen
          </Link>
        </div>

        <button className="md:hidden text-white/70" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-bg2 border-t border-white/8 px-6 py-4 flex flex-col gap-2">
          {links.map(l => (
            <Link key={l.href} href={l.href} className="text-sm text-white/70 py-2" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/login" className="text-sm text-accent3 py-2" onClick={() => setOpen(false)}>Kundenbereich</Link>
          <Link href="/marketing/kontakt" className="btn-primary text-sm text-center mt-2" onClick={() => setOpen(false)}>Demo anfragen</Link>
        </div>
      )}
    </nav>
  )
}
