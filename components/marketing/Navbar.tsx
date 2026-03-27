'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
      style={{background:'rgba(10,8,18,0.85)',backdropFilter:'blur(16px)',borderBottom:'1px solid rgba(255,255,255,0.08)'}}>
      <Link href="/" className="flex items-center gap-2 font-display font-bold text-lg text-white">
        <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse inline-block"/>
        Rezeption24
      </Link>
      <ul className="hidden md:flex gap-1 list-none">
        {[['Funktionen','/#funktionen'],['Setup','/setup'],['Branchen','/branchen'],['Preise','/preise'],['Über uns','/ueber-uns']].map(([label,href])=>(
          <li key={label}>
            <Link href={href} className="text-sm px-3 py-2 rounded-lg transition-all"
              style={{color:'rgba(241,238,255,0.55)'}}
              onMouseEnter={e=>(e.currentTarget.style.color='#f1eeff')}
              onMouseLeave={e=>(e.currentTarget.style.color='rgba(241,238,255,0.55)')}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3">
        <Link href="/login" className="text-sm px-3 py-2 rounded-lg hidden md:block transition-colors"
          style={{color:'rgba(241,238,255,0.55)'}}>Kundenbereich</Link>
        <Link href="/kontakt" className="text-sm font-medium px-4 py-2 rounded-full text-white transition-all"
          style={{background:'#7c3aed',boxShadow:'0 0 24px rgba(124,58,237,0.35)'}}>
          Demo anfragen
        </Link>
      </div>
    </nav>
  )
}
