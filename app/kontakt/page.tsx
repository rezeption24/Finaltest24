'use client'
import { useState } from 'react'
import Navbar from '@/components/marketing/Navbar'
import Footer from '@/components/marketing/Footer'

export default function Kontakt() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      firma: (form.elements.namedItem('firma') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      interesse: (form.elements.namedItem('interesse') as HTMLSelectElement).value,
      nachricht: (form.elements.namedItem('nachricht') as HTMLTextAreaElement).value,
    }
    await fetch('/api/contact', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(data) })
    setLoading(false)
    setSent(true)
  }

  const inputStyle = {width:'100%',padding:'0.75rem 1rem',borderRadius:'10px',border:'1px solid rgba(255,255,255,0.12)',background:'#1a1526',color:'#f1eeff',fontFamily:'inherit',fontSize:'0.9rem',outline:'none'}
  const labelStyle = {fontSize:'0.75rem',fontWeight:500,letterSpacing:'0.06em',textTransform:'uppercase' as const,color:'rgba(241,238,255,0.35)',display:'block',marginBottom:'0.35rem'}

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{color:'#9d5cf6'}}>Kontakt</p>
            <h1 className="font-display font-bold mb-4" style={{fontSize:'clamp(2rem,4vw,3rem)',letterSpacing:'-0.02em'}}>Sprechen wir.</h1>
            <p className="text-base mb-8 leading-relaxed" style={{color:'rgba(241,238,255,0.55)'}}>Demo anfragen, Fragen stellen oder direkt loslegen – wir melden uns innerhalb von 24 Stunden persönlich.</p>
            {[
              {icon:'✉️', label:'hallo@rezeption24.com'},
              {icon:'📞', label:'+49 711 123 456 78'},
              {icon:'📍', label:'Königstraße 12, 70173 Stuttgart'},
            ].map(d=>(
              <div key={d.label} className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                  style={{background:'rgba(124,58,237,0.12)',border:'1px solid rgba(124,58,237,0.2)'}}>
                  {d.icon}
                </div>
                <span className="text-sm" style={{color:'rgba(241,238,255,0.6)'}}>{d.label}</span>
              </div>
            ))}
          </div>
          <div>
            {sent ? (
              <div className="rounded-2xl p-8 text-center" style={{background:'rgba(34,197,94,0.08)',border:'1px solid rgba(34,197,94,0.2)'}}>
                <div className="text-4xl mb-4">✓</div>
                <h3 className="font-display font-bold text-xl mb-2 text-white">Nachricht gesendet!</h3>
                <p style={{color:'rgba(241,238,255,0.55)'}}>Wir melden uns innerhalb von 24 Stunden bei Ihnen.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1rem'}}>
                  <div><label style={labelStyle}>Name</label><input name="name" placeholder="Max Mustermann" style={inputStyle} required /></div>
                  <div><label style={labelStyle}>Unternehmen</label><input name="firma" placeholder="Musterfirma GmbH" style={inputStyle} /></div>
                </div>
                <div><label style={labelStyle}>E-Mail</label><input name="email" type="email" placeholder="max@musterfirma.de" style={inputStyle} required /></div>
                <div>
                  <label style={labelStyle}>Interesse</label>
                  <select name="interesse" style={{...inputStyle}}>
                    <option>Demo anfragen</option>
                    <option>Frage stellen</option>
                    <option>Enterprise-Angebot</option>
                    <option>Technische Integration</option>
                  </select>
                </div>
                <div><label style={labelStyle}>Nachricht</label><textarea name="nachricht" placeholder="Wie können wir Ihnen helfen?" rows={5} style={{...inputStyle,resize:'vertical'}} /></div>
                <button type="submit" disabled={loading} className="px-8 py-3.5 rounded-full font-medium text-white self-start transition-all"
                  style={{background:'#7c3aed',boxShadow:'0 0 30px rgba(124,58,237,0.35)',opacity: loading ? 0.7 : 1}}>
                  {loading ? 'Wird gesendet...' : 'Nachricht senden →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
