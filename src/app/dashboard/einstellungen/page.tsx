'use client'
import { useState } from 'react'

export default function EinstellungenPage() {
  const [saved, setSaved] = useState(false)

  return (
    <div>
      <h1 className="font-head text-2xl font-bold mb-8">Einstellungen</h1>
      <div className="space-y-4 max-w-2xl">
        <div className="card p-6">
          <h3 className="font-head font-semibold mb-5">Assistent konfigurieren</h3>
          <div className="space-y-4">
            <div><label className="text-xs text-white/40 uppercase tracking-widest block mb-1.5">Name des Assistenten</label><input className="input max-w-xs" defaultValue="Lisa" /></div>
            <div><label className="text-xs text-white/40 uppercase tracking-widest block mb-1.5">Begrüßungstext</label><textarea className="input min-h-[80px]" defaultValue="Guten Tag, Sie sind verbunden mit unserem Büro. Wie kann ich Ihnen helfen?" /></div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-widest block mb-1.5">Stimme</label>
              <select className="input max-w-xs">
                <option>Lisa (weiblich, freundlich)</option>
                <option>Max (männlich, professionell)</option>
                <option>Sophie (weiblich, neutral)</option>
              </select>
            </div>
            <button onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 3000) }} className="btn-primary px-6 py-2.5 text-sm">
              {saved ? '✓ Gespeichert' : 'Speichern'}
            </button>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="font-head font-semibold mb-5">Benachrichtigungen</h3>
          <div className="space-y-3">
            {[
              { label: 'E-Mail nach jedem Anruf', defaultChecked: true },
              { label: 'Benachrichtigung bei verpasstem Anruf', defaultChecked: true },
              { label: 'Wöchentliche Zusammenfassung', defaultChecked: false },
            ].map(({ label, defaultChecked }) => (
              <label key={label} className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked={defaultChecked} className="w-4 h-4 accent-violet-500" />
                <span className="text-sm text-white/60">{label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
