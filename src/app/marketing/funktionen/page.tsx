import { Phone, Calendar, FileText, ArrowRight, Globe, Shield, Clock, BarChart } from 'lucide-react'

export default function FunktionenPage() {
  const features = [
    { icon: Phone, title: 'Natürliche Gesprächsführung', desc: 'Kein roboterhafter Klang. Unsere KI führt echte Gespräche – versteht Kontext, stellt Rückfragen, reagiert flexibel. Ihre Kunden werden den Unterschied kaum bemerken.' },
    { icon: Calendar, title: 'Automatische Terminbuchung', desc: 'Verbinden Sie Ihren Google Kalender oder Outlook. Der Assistent sieht Ihre freien Zeiten und bucht Termine direkt im Gespräch – ohne menschliches Zutun.' },
    { icon: FileText, title: 'Sofort-Zusammenfassung', desc: 'Nach jedem Anruf erhalten Sie eine präzise Zusammenfassung mit Anliegen, Kontaktdaten und empfohlenen nächsten Schritten – per E-Mail oder im Dashboard.' },
    { icon: ArrowRight, title: 'Intelligente Weiterleitung', desc: 'Dringende Anrufe werden sofort an die richtige Person weitergeleitet. Regeln definieren Sie selbst – nach Thema, Uhrzeit oder Anrufer.' },
    { icon: Globe, title: '15+ Sprachen', desc: 'Akzentfrei, natürlich – in Deutsch, Englisch, Türkisch, Arabisch, Französisch und vielen mehr. Ideal für international tätige Unternehmen.' },
    { icon: Shield, title: 'DSGVO-konform', desc: 'Alle Daten werden auf EU-Servern in Deutschland verarbeitet. Datenschutz ist kein Buzzword bei uns – er ist Grundlage jeder Entscheidung.' },
    { icon: Clock, title: '24/7 Verfügbarkeit', desc: 'Ihr Assistent kennt keine Feiertage, Urlaub oder Krankheit. Er ist immer da – in der Nacht, am Wochenende, zu den Feiertagen.' },
    { icon: BarChart, title: 'Kunden-Dashboard', desc: 'Alle Anrufe, Minuten und Statistiken übersichtlich auf einen Blick. Exportierbar, filterbar und immer aktuell.' },
  ]

  return (
    <div className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="section-tag">Funktionen</div>
        <h1 className="section-heading">Alles was Ihr Telefon braucht</h1>
        <p className="section-sub mb-16 max-w-2xl">Von der intelligenten Gesprächsführung bis zur automatischen Terminbuchung – ein Assistent, der wirklich versteht.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map(f => (
            <div key={f.title} className="card p-8 hover:border-accent/30 transition-all duration-200 hover:-translate-y-1 group">
              <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <f.icon size={20} className="text-accent2" />
              </div>
              <h3 className="font-head font-semibold text-base mb-2">{f.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
