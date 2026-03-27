import Navbar from '@/components/marketing/Navbar'
import Footer from '@/components/marketing/Footer'
import Link from 'next/link'

const steps = [
  {n:'01',title:'Konto erstellen & Paket wählen',desc:'Registrieren Sie sich kostenlos. Kein Kreditkarte nötig für die 14-tägige Testphase.',tip:'Tipp: Starten Sie mit dem Professional-Paket für den vollen Funktionsumfang im Test.'},
  {n:'02',title:'Assistenten konfigurieren',desc:'Geben Sie Ihrem Assistenten einen Namen, wählen Sie eine Stimme und beschreiben Sie Ihr Unternehmen.',tip:'Tipp: Je mehr Details Sie angeben, desto natürlicher klingt der Assistent.'},
  {n:'03',title:'Rufumleitung einrichten',desc:'Leiten Sie Ihre Geschäftsnummer auf Ihre Rezeption24-Nummer um. Geht in 5 Minuten, wir helfen dabei.',tip:'Tipp: Richten Sie die Umleitung nur für "Nicht erreichbar" ein – so nehmen Sie Anrufe selbst an wenn Sie verfügbar sind.'},
  {n:'04',title:'Kalender verbinden (optional)',desc:'Verbinden Sie Google Kalender oder Outlook für automatische Terminbuchungen direkt im Gespräch.',tip:null},
  {n:'05',title:'Fertig – testen Sie Ihren Assistenten',desc:'Rufen Sie Ihre eigene Nummer an und erleben Sie wie Ihr KI-Assistent klingt. Jederzeit anpassbar.',tip:'Tipp: Bitten Sie Freunde oder Mitarbeiter um Feedback beim ersten Test.'},
]

export default function Setup() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{color:'#9d5cf6'}}>Einrichtung</p>
          <h1 className="font-display font-bold mb-4" style={{fontSize:'clamp(2rem,4vw,3rem)',letterSpacing:'-0.02em'}}>In 30 Minuten startklar</h1>
          <p className="text-lg mb-16" style={{color:'rgba(241,238,255,0.55)'}}>Kein Techniker nötig. Folgen Sie einfach diesen Schritten.</p>
          <div className="space-y-0">
            {steps.map((s,i)=>(
              <div key={s.n} className="flex gap-6 pb-10" style={{borderBottom: i<steps.length-1 ? '1px solid rgba(255,255,255,0.08)' : 'none',paddingTop: i>0 ? '2.5rem' : 0}}>
                <div className="w-11 h-11 rounded-full flex-shrink-0 flex items-center justify-center font-display font-bold text-sm"
                  style={{background:'rgba(124,58,237,0.12)',border:'1px solid rgba(124,58,237,0.3)',color:'#9d5cf6'}}>
                  {s.n}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg mb-2 text-white">{s.title}</h3>
                  <p className="text-sm leading-relaxed mb-3" style={{color:'rgba(241,238,255,0.55)'}}>{s.desc}</p>
                  {s.tip && <div className="text-sm px-4 py-3 rounded-xl" style={{background:'rgba(124,58,237,0.08)',border:'1px solid rgba(124,58,237,0.15)',color:'#c084fc'}}>💡 {s.tip}</div>}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <Link href="/kontakt" className="inline-block px-8 py-3.5 rounded-full font-medium text-white"
              style={{background:'#7c3aed',boxShadow:'0 0 40px rgba(124,58,237,0.4)'}}>
              Jetzt starten – 14 Tage kostenlos
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
