'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError('E-Mail oder Passwort falsch.')
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="font-head font-bold text-2xl">
            Rezeption<span className="text-accent2">24</span>
          </Link>
          <p className="text-white/40 text-sm mt-2">Kundenbereich · Bitte anmelden</p>
        </div>

        <div className="card p-8">
          {error && (
            <div className="bg-red-500/10 border border-red-500/25 text-red-300 rounded-xl px-4 py-3 text-sm mb-5">
              {error}
            </div>
          )}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs text-white/40 uppercase tracking-widest block mb-1.5">E-Mail</label>
              <input type="email" className="input" placeholder="ihre@email.de" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-widest block mb-1.5">Passwort</label>
              <input type="password" className="input" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 mt-2 disabled:opacity-50">
              {loading ? 'Anmelden...' : 'Anmelden'}
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-white/30">
            Noch kein Zugang?{' '}
            <Link href="/marketing/kontakt" className="text-accent3 hover:text-accent2 transition-colors">
              Demo anfragen
            </Link>
          </div>
        </div>

        <div className="mt-4 card p-4 text-xs text-white/30">
          <p className="font-semibold text-white/50 mb-1">🔑 Demo-Zugangsdaten:</p>
          <p>E-Mail: <span className="text-accent3">demo@rezeption24.com</span></p>
          <p>Passwort: <span className="text-accent3">demo1234</span></p>
          <p className="mt-2 text-white/20">Konto in Supabase anlegen um Demo zu aktivieren.</p>
        </div>
      </div>
    </div>
  )
}
