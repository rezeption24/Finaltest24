'use client'
import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import Link from 'next/link'
import { LayoutDashboard, Phone, Clock, Settings, LogOut } from 'lucide-react'

const navItems = [
  { href: '/dashboard', label: 'Übersicht', icon: LayoutDashboard },
  { href: '/dashboard/anrufe', label: 'Anrufe', icon: Phone },
  { href: '/dashboard/minuten', label: 'Minuten', icon: Clock },
  { href: '/dashboard/einstellungen', label: 'Einstellungen', icon: Settings },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const supabase = createClient()
  const [email, setEmail] = useState('')

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/login')
      else setEmail(data.user.email ?? '')
    })
  }, [])

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Sidebar */}
      <aside className="w-56 bg-bg2 border-r border-white/8 flex flex-col fixed inset-y-0">
        <div className="px-5 py-5 border-b border-white/8">
          <Link href="/" className="font-head font-bold text-base">
            Rezeption<span className="text-accent2">24</span>
          </Link>
          <p className="text-xs text-white/30 mt-0.5 truncate">{email}</p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          <p className="text-xs text-white/25 uppercase tracking-widest px-2 mb-2">Übersicht</p>
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-all ${
                pathname === href
                  ? 'bg-accent/15 text-white'
                  : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="px-3 py-4 border-t border-white/8">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm text-white/30 hover:text-white hover:bg-white/5 transition-all w-full"
          >
            <LogOut size={16} />
            Abmelden
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="ml-56 flex-1 p-8">
        {children}
      </main>
    </div>
  )
}
