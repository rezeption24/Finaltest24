export default function SetupPage() {
  const steps = [
    { n: 1, title: 'Konto erstellen & Paket wählen', desc: 'Registrieren Sie sich kostenlos. Keine Kreditkarte für die 14-tägige Testphase. Wählen Sie das Paket das zu Ihrer Unternehmensgröße passt.', tip: 'Starten Sie mit dem Professional-Paket für den vollen Funktionsumfang im Test.' },
    { n: 2, title: 'Assistenten konfigurieren', desc: 'Geben Sie Ihrem Assistenten einen Namen, wählen Sie eine Stimme und beschreiben Sie Ihr Unternehmen. Der Assistent lernt aus Ihren Informationen.', tip: 'Je mehr Details Sie angeben, desto natürlicher klingt der Assistent.' },
    { n: 3, title: 'Rufumleitung einrichten', desc: 'Leiten Sie Ihre Geschäftsnummer auf Ihre persönliche Rezeption24-Nummer um. Das geht in der Telefoneinstellung Ihres Anbieters – dauert 5 Minuten.', tip: 'Richten Sie die Umleitung nur für "Nicht erreichbar" ein – so nehmen Sie Anrufe selbst an wenn Sie verfügbar sind.' },
    { n: 4, title: 'Kalender verbinden (optional)', desc: 'Verbinden Sie Google Kalender oder Outlook für automatische Terminbuchungen. Der Assistent sieht Ihre freien Zeiten und bucht direkt im Gespräch.', tip: null },
    { n: 5, title: 'Fertig – Assistenten testen', desc: 'Rufen Sie Ihre eigene Nummer an und erleben Sie wie Ihr KI-Assistent klingt. Passen Sie Stimme, Begrüßung und Antworten jederzeit im Dashboard an.', tip: 'Bitten Sie Freunde oder Mitarbeiter um Feedback beim ersten Test.' },
  ]

  return (
    <div className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="section-tag">Einrichtung</div>
        <h1 className="section-heading">In 30 Minuten startklar</h1>
        <p className="section-sub mb-16">Kein Techniker, kein kompliziertes Setup. Folgen Sie einfach diesen Schritten.</p>

        <div className="space-y-0 divide-y divide-white/8">
          {steps.map(s => (
            <div key={s.n} className="flex gap-6 py-8">
              <div className="w-11 h-11 rounded-full bg-accent/10 border border-accent/25 flex items-center justify-center flex-shrink-0 font-head font-bold text-accent2">
                {s.n}
              </div>
              <div>
                <h3 className="font-head font-semibold text-base mb-2">{s.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed mb-3">{s.desc}</p>
                {s.tip && (
                  <div className="bg-accent/8 border border-accent/15 rounded-xl px-4 py-3 text-xs text-accent3">
                    💡 {s.tip}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-gradient-to-r from-accent/15 to-accent3/8 border border-accent/20 rounded-2xl p-10">
          <h2 className="font-head text-2xl font-bold mb-3">Bereit loszulegen?</h2>
          <p className="text-white/55 mb-6">14 Tage kostenlos testen – keine Kreditkarte erforderlich.</p>
          <a href="/marketing/kontakt" className="btn-primary px-8 py-4">Jetzt starten</a>
        </div>
      </div>
    </div>
  )
}
