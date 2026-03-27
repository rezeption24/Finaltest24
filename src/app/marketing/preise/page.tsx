export default function PreisePage() {
  const plans = [
    {
      name: 'Starter', price: '49', desc: 'Ideal für Einzelunternehmer und kleine Teams',
      features: ['Bis zu 100 Anrufe / Monat', 'E-Mail-Zusammenfassungen', '1 Stimmprofil', 'Deutsch & Englisch', 'Basis-Dashboard', 'E-Mail Support'],
      cta: 'Jetzt starten', popular: false,
    },
    {
      name: 'Professional', price: '149', desc: 'Für wachsende Unternehmen mit hohem Anrufvolumen',
      features: ['Bis zu 500 Anrufe / Monat', 'Vollständiges Dashboard & Analytik', 'Kalenderintegration (Google, Outlook)', '5 Sprachen inklusive', 'CRM-Anbindung', 'Priorität-Support (Chat & Tel.)', 'Anruf-Aufzeichnungen (opt-in)'],
      cta: 'Demo anfragen', popular: true,
    },
    {
      name: 'Enterprise', price: null, desc: 'Individuelle Lösungen für große Organisationen',
      features: ['Unbegrenzte Anrufe', 'Eigene KI-Stimme & Branding', 'API-Zugang & Webhooks', '15+ Sprachen', 'Dedizierter Account Manager', 'SLA-Garantie', 'On-Premise möglich'],
      cta: 'Kontakt aufnehmen', popular: false,
    },
  ]

  return (
    <div className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="section-tag">Preise</div>
        <h1 className="section-heading">Transparent. Fair. Skalierbar.</h1>
        <p className="section-sub mb-16">Keine Setup-Gebühren. Keine Überraschungen. Monatlich kündbar.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map(p => (
            <div key={p.name} className={`relative card p-8 ${p.popular ? 'border-accent/50 bg-gradient-to-b from-accent/10 to-card' : ''}`}>
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-semibold px-4 py-1 rounded-full tracking-wider">
                  BELIEBTESTES PAKET
                </div>
              )}
              <div className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">{p.name}</div>
              {p.price ? (
                <div className="font-head text-5xl font-bold mb-1">€{p.price}<span className="text-base font-normal text-white/40"> / Monat</span></div>
              ) : (
                <div className="font-head text-3xl font-bold mb-1">Auf Anfrage</div>
              )}
              <p className="text-sm text-white/40 pb-5 mb-5 border-b border-white/8">{p.desc}</p>
              <ul className="space-y-3 mb-8">
                {p.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-white/60">
                    <span className="text-accent2 font-bold mt-0.5">✓</span>{f}
                  </li>
                ))}
              </ul>
              <a href="/marketing/kontakt" className={`block text-center py-3 rounded-full text-sm font-medium transition-all ${p.popular ? 'bg-accent hover:bg-accent2 text-white shadow-[0_0_30px_rgba(124,58,237,0.3)]' : 'border border-white/20 hover:bg-white/8 text-white'}`}>
                {p.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-2xl mx-auto">
          <h2 className="font-head text-2xl font-bold mb-6 text-center">Häufige Fragen zu Preisen</h2>
          {[
            { q: 'Was zählt als ein Anruf?', a: 'Jedes eingehende Gespräch das von unserem Assistenten angenommen wird – unabhängig von der Dauer.' },
            { q: 'Was passiert wenn ich mein Limit überschreite?', a: 'Sie erhalten eine Benachrichtigung bei 80% Auslastung. Danach können Sie upgraden oder Zusatz-Pakete buchen.' },
            { q: 'Gibt es eine Testphase?', a: 'Ja – 14 Tage kostenlos, keine Kreditkarte erforderlich. Voller Funktionsumfang des Professional-Pakets.' },
          ].map(faq => (
            <details key={faq.q} className="bg-bg2 border-b border-white/8 py-4 px-6 cursor-pointer group">
              <summary className="font-medium text-sm list-none flex justify-between items-center">
                {faq.q}<span className="text-white/30 group-open:rotate-45 transition-transform inline-block">+</span>
              </summary>
              <p className="text-sm text-white/50 mt-3 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  )
}
