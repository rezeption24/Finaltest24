export default function BranchenPage() {
  const branchen = [
    { emoji: '⚖️', name: 'Rechtsanwälte & Kanzleien', desc: 'Mandantenanfragen professionell entgegennehmen, Erstgespräche terminieren und sensible Informationen sicher erfassen.', items: ['Mandantenaufnahme automatisieren', 'Dringende Fälle priorisieren', 'Termin-Buchung mit Konfliktprüfung', 'Diskreter, professioneller Ton'] },
    { emoji: '🔧', name: 'Handwerk & Haustechnik', desc: 'Notfälle rund um die Uhr annehmen, Aufträge strukturiert erfassen und Technikerplanung effizienter gestalten.', items: ['Notfall-Triage automatisch', 'Auftragserfassung mit Adresse', 'Rückruf-Koordination', 'Angebots-Anfragen vorqualifizieren'] },
    { emoji: '🏨', name: 'Hotels & Gastronomie', desc: 'Reservierungen annehmen, Gästefragen beantworten und Tischbuchungen verwalten – auch wenn die Rezeption besetzt ist.', items: ['Tisch- und Zimmerreservierung', 'Häufige Gästefragen beantworten', 'Check-in Informationen geben', 'Mehrsprachig für internationale Gäste'] },
    { emoji: '🏠', name: 'Immobilien', desc: 'Interessentenanfragen qualifizieren, Besichtigungen terminieren und Exposé-Anfragen professionell bearbeiten.', items: ['Interessenten vorqualifizieren', 'Besichtigungstermine koordinieren', 'Objekt-Infos automatisch geben', 'Makler-Weiterleitung bei Bedarf'] },
    { emoji: '🛒', name: 'E-Commerce & Online-Shops', desc: 'Bestellstatus, Retouren, Produktfragen – entlasten Sie Ihren Kundenservice mit einem intelligenten Telefonassistenten.', items: ['Bestellstatus-Auskunft automatisch', 'Retouren-Prozess einleiten', 'Produktberatung am Telefon', 'Eskalation bei komplexen Fällen'] },
    { emoji: '🏥', name: 'Arztpraxen & Gesundheit', desc: 'Terminvereinbarungen, Rezeptanfragen und Überweisungen – entlasten Sie Ihr Praxisteam spürbar.', items: ['Terminbuchung & Erinnerungen', 'Rezept- und Überweisungsanfragen', 'Notfall-Weiterleitung', 'DSGVO-konform für Gesundheitsdaten'] },
  ]

  return (
    <div className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="section-tag">Branchen</div>
        <h1 className="section-heading">Für Ihre Branche gemacht</h1>
        <p className="section-sub mb-16 max-w-2xl">Rezeption24 passt sich Ihrem Unternehmen an – mit branchenspezifischen Antwortvorlagen und Workflows.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {branchen.map(b => (
            <div key={b.name} className="card p-7 hover:border-accent/30 hover:-translate-y-1 transition-all duration-200">
              <div className="text-3xl mb-4">{b.emoji}</div>
              <h3 className="font-head font-semibold text-base mb-2">{b.name}</h3>
              <p className="text-sm text-white/50 leading-relaxed mb-5">{b.desc}</p>
              <ul className="space-y-2">
                {b.items.map(i => (
                  <li key={i} className="text-xs text-accent3 flex items-center gap-2">
                    <span className="opacity-60">→</span>{i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="card p-7 border-dashed flex flex-col items-center justify-center text-center min-h-[280px]">
            <div className="text-3xl mb-4">✨</div>
            <h3 className="font-head font-semibold mb-2">Ihre Branche?</h3>
            <p className="text-sm text-white/50 mb-5">Rezeption24 lässt sich für jede Branche individuell konfigurieren.</p>
            <a href="/marketing/kontakt" className="btn-primary text-sm px-5 py-2.5">Anfragen</a>
          </div>
        </div>
      </div>
    </div>
  )
}
