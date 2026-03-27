'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import Link from 'next/link'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError('E-Mail oder Passwort falsch.')
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  const inputStyle = {width:'100%',padding:'0.75rem 1rem',borderRadius:'10px',border:'1px solid rgba(255,255,255,0.12)',background:'rgba(255,255,255,0.04)',color:'#f1eeff',fontFamily:'inherit',fontSize:'0.9rem',outline:'none',transition:'border-color 0.2s'}

  return (
    <div className="min-h-screen flex items-center justify-center px-6" style={{background:'#0a0812'}}>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link href="/" className="font-display font-bold text-2xl text-white">
            Rezeption<span style={{color:'#9d5cf6'}}>24</span>
          </Link>
          <p className="mt-2 text-sm" style={{color:'rgba(241,238,255,0.45)'}}>Kundenbereich · Bitte anmelden</p>
        </div>
        <div className="rounded-2xl p-8" style={{background:'#1e1830',border:'1px solid rgba(255,255,255,0.08)'}}>
          {error && (
            <div className="mb-4 px-4 py-3 rounded-xl text-sm" style={{background:'rgba(239,68,68,0.1)',border:'1px solid rgba(239,68,68,0.25)',color:'#fca5a5'}}>
              {error}
            </div>
          )}
          <form onSubmit={handleLogin} style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2" style={{color:'rgba(241,238,255,0.35)'}}>E-Mail</label>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="ihre@email.de" style={inputStyle} required />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2" style={{color:'rgba(241,238,255,0.35)'}}>Passwort</label>
              <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" style={inputStyle} required />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-full font-medium text-white mt-2 transition-all"
              style={{background:'#7c3aed',boxShadow:'0 0 24px rgba(124,58,237,0.3)',opacity:loading?0.7:1}}>
              {loading ? 'Anmelden...' : 'Anmelden'}
            </button>
          </form>
          <p className="text-center text-xs mt-4" style={{color:'rgba(241,238,255,0.3)'}}>
            Noch kein Zugang?{' '}
            <Link href="/kontakt" style={{color:'#c084fc'}}>Demo anfragen</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
