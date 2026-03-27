'use client'
import { useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function KontaktPage() {
  const [sent, setSent] = useState(false)

  return (
    <div className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <div className="section-tag">Kontakt</div>
            <h1 className="section-heading">Sprechen wir.</h1>
            <p className="text-white/55 leading-relaxed mb-8">Demo anfragen, Fragen stellen oder direkt loslegen – wir melden uns innerhalb von 24 Stunden persönlich bei Ihnen.</p>
            <div className="space-y-4">
              {[
                { icon: Mail, text: 'hallo@rezeption24.com' },
                { icon: Phone, text: '+49 711 123 456 78' },
                { icon: MapPin, text: 'Königstraße 12, 70173 Stuttgart' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-4 text-sm text-white/55">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-accent2" />
                  </div>
                  {text}
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-xs text-white/40 uppercase tracking-widest block mb-1.5">Name</label><input className="input" placeholder="Max Mustermann" /></div>
              <div><label className="text-xs text-white/40 uppercase tracking-widest block mb-1.5">Unternehmen</label><input className="input" placeholder="Musterfirma GmbH" /></div>
            </div>
            <div><label className="text-xs text-white/40 uppercase tracking-widest block mb-1.5">E-Mail</label><input type="email" className="input" placeholder="max@musterfirma.de" /></div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-widest block mb-1.5">Interesse</label>
              <select className="input">
                <option>Demo anfragen</option>
                <option>Frage stellen</option>
                <option>Enterprise-Angebot</option>
                <option>Technische Integration</option>
              </select>
            </div>
            <div><label className="text-xs text-white/40 uppercase tracking-widest block mb-1.5">Nachricht</label><textarea className="input min-h-[120px] resize-y" placeholder="Wie können wir Ihnen helfen?" /></div>
            {sent ? (
              <div className="bg-green-500/10 border border-green-500/25 text-green-300 rounded-xl px-4 py-3 text-sm">
                ✓ Vielen Dank! Wir melden uns innerhalb von 24 Stunden.
              </div>
            ) : (
              <button type="submit" className="btn-primary w-full py-3.5">Nachricht senden →</button>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}
