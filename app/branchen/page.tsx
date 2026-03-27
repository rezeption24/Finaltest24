import Navbar from '@/components/marketing/Navbar'
import Footer from '@/components/marketing/Footer'
import Link from 'next/link'

const branchen = [
  {emoji:'⚖️',name:'Rechtsanwälte & Kanzleien',desc:'Mandantenanfragen professionell entgegennehmen, Erstgespräche terminieren und sensible Informationen sicher erfassen.',features:['Mandantenaufnahme automatisieren','Dringende Fälle priorisieren','Termin-Buchung mit Konfliktprüfung','Diskreter, professioneller Ton']},
  {emoji:'🔧',name:'Handwerk & Haustechnik',desc:'Notfälle rund um die Uhr annehmen, Aufträge strukturiert erfassen und Technikerplanung effizienter gestalten.',features:['Notfall-Triage automatisch','Auftragserfassung mit Adresse','Rückruf-Koordination','Angebots-Anfragen vorqualifizieren']},
  {emoji:'🏨',name:'Hotels & Gastronomie',desc:'Reservierungen annehmen, Gästefragen beantworten und Tischbuchungen verwalten – auch wenn die Rezeption besetzt ist.',features:['Tisch- und Zimmerreservierung','Häufige Gästefragen beantworten','Check-in Informationen geben','Mehrsprachig für internationale Gäste']},
  {emoji:'🏠',name:'Immobilien',desc:'Interessentenanfragen qualifizieren, Besichtigungen terminieren und Exposé-Anfragen professionell bearbeiten.',features:['Interessenten vorqualifizieren','Besichtigungstermine koordinieren','Objekt-Infos automatisch geben','Makler-Weiterleitung bei Bedarf']},
  {emoji:'🛒',name:'E-Commerce & Online-Shops',desc:'Bestellstatus, Retouren, Produktfragen – entlasten Sie Ihren Kundenservice mit einem intelligenten Telefonassistenten.',features:['Bestellstatus-Auskunft automatisch','Retouren-Prozess einleiten','Produktberatung am Telefon','Eskalation bei komplexen Fällen']},
]

export default function Branchen() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{color:'#9d5cf6'}}>Branchen</p>
          <h1 className="font-display font-bold mb-4" style={{fontSize:'clamp(2rem,4vw,3rem)',letterSpacing:'-0.02em'}}>Für Ihre Branche gemacht</h1>
          <p className="text-lg mb-16" style={{color:'rgba(241,238,255,0.55)'}}>Rezeption24 passt sich Ihrem Unternehmen an – mit branchenspezifischen Vorlagen und Workflows.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {branchen.map(b=>(
              <div key={b.name} className="rounded-2xl p-7 transition-all" style={{background:'#1e1830',border:'1px solid rgba(255,255,255,0.08)'}}>
                <span className="text-3xl mb-4 block">{b.emoji}</span>
                <h3 className="font-display font-semibold text-lg mb-2 text-white">{b.name}</h3>
                <p className="text-sm leading-relaxed mb-5" style={{color:'rgba(241,238,255,0.55)'}}>{b.desc}</p>
                <ul className="space-y-2">
                  {b.features.map(f=>(
                    <li key={f} className="flex items-center gap-2 text-sm" style={{color:'#c084fc'}}>
                      <span style={{opacity:0.6}}>→</span>{f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="rounded-2xl p-7 flex flex-col items-center justify-center text-center" style={{background:'transparent',border:'1px dashed rgba(255,255,255,0.15)',minHeight:'280px'}}>
              <span className="text-3xl mb-3">✨</span>
              <h3 className="font-display font-semibold text-lg mb-2 text-white">Ihre Branche?</h3>
              <p className="text-sm mb-5" style={{color:'rgba(241,238,255,0.55)'}}>Rezeption24 lässt sich für jede Branche individuell konfigurieren.</p>
              <Link href="/kontakt" className="px-5 py-2.5 rounded-full text-sm font-medium text-white" style={{background:'#7c3aed'}}>Anfragen</Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
