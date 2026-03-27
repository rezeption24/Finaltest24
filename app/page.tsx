import Navbar from '@/components/marketing/Navbar'
import Footer from '@/components/marketing/Footer'
import Link from 'next/link'

const features = [
  {icon:'📞', title:'Natürliche Gesprächsführung', desc:'Kein roboterhafter Klang. Unsere KI führt echte Gespräche, versteht Kontext und reagiert flexibel auf jede Situation.'},
  {icon:'📅', title:'Automatische Terminbuchung', desc:'Kalenderintegration inklusive. Termine werden direkt im Gespräch gebucht – Google Kalender und Outlook werden unterstützt.'},
  {icon:'📋', title:'Sofort-Zusammenfassung', desc:'Nach jedem Anruf erhalten Sie eine präzise Zusammenfassung per E-Mail und im Dashboard.'},
  {icon:'🔀', title:'Intelligente Weiterleitung', desc:'Dringende Anrufe landen sofort bei der richtigen Person. Weiterleitungsregeln selbst definieren.'},
  {icon:'🌍', title:'15+ Sprachen', desc:'Akzentfrei und natürlich – in Deutsch, Englisch, Türkisch, Arabisch und vielen weiteren Sprachen.'},
  {icon:'📊', title:'Kunden-Dashboard', desc:'Alle Anrufe, Minuten und Statistiken auf einen Blick. Für Sie und Ihr Team jederzeit einsehbar.'},
]

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* HERO */}
        <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" style={{background:'radial-gradient(ellipse 80% 50% at 50% 20%,rgba(124,58,237,0.18),transparent)'}}/>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium mb-8 uppercase tracking-widest"
            style={{background:'rgba(124,58,237,0.12)',border:'1px solid rgba(124,58,237,0.25)',color:'#c084fc'}}>
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse"/>
            KI-Telefonie · Next Generation
          </div>
          <h1 className="font-display font-extrabold leading-tight tracking-tight mb-6"
            style={{fontSize:'clamp(3rem,7vw,5.5rem)',maxWidth:'14ch'}}>
            Ihr Telefon.<br/>
            <span style={{background:'linear-gradient(135deg,#c084fc,#7c3aed,#a78bfa)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
              Immer besetzt.
            </span>
          </h1>
          <p className="text-lg mb-10 max-w-xl" style={{color:'rgba(241,238,255,0.6)',lineHeight:'1.75'}}>
            Rezeption24 beantwortet jeden Anruf – intelligent, natürlich, rund um die Uhr. Kein Warteschleife. Keine verpassten Kunden.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-16">
            <Link href="/kontakt" className="px-8 py-3.5 rounded-full font-medium text-white transition-all"
              style={{background:'#7c3aed',boxShadow:'0 0 40px rgba(124,58,237,0.4)'}}>
              Kostenlos starten
            </Link>
            <Link href="/setup" className="px-8 py-3.5 rounded-full font-medium transition-all"
              style={{border:'1px solid rgba(255,255,255,0.15)',color:'#f1eeff'}}>
              Wie es funktioniert →
            </Link>
          </div>
          {/* Stats */}
          <div className="flex rounded-xl overflow-hidden" style={{background:'#110e1a',gap:'1px',maxWidth:'640px',width:'100%',outline:'1px solid rgba(255,255,255,0.08)'}}>
            {[['24/7','Verfügbarkeit',true],['< 2s','Reaktionszeit',false],['98%','Erkennungsrate',false],['15+','Sprachen',false]].map(([num,label,green])=>(
              <div key={String(label)} className="flex-1 py-5 text-center" style={{background:'#1a1526'}}>
                <div className="font-display font-bold text-2xl" style={{color: green ? '#4ade80' : '#f1eeff'}}>{num}</div>
                <div className="text-xs mt-1 uppercase tracking-wider" style={{color:'rgba(241,238,255,0.3)'}}>{label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* TRUST */}
        <div className="py-8 px-6" style={{borderTop:'1px solid rgba(255,255,255,0.06)',borderBottom:'1px solid rgba(255,255,255,0.06)',background:'#110e1a'}}>
          <div className="max-w-4xl mx-auto">
            <p className="text-center text-xs uppercase tracking-widest mb-6" style={{color:'rgba(241,238,255,0.3)'}}>Vertrauen von Unternehmen in ganz Deutschland</p>
            <div className="flex flex-wrap justify-center gap-10 opacity-40">
              {['Kanzlei Bauer','Hotel Bergblick','Immobilien Stark','Sanitär König','Praxis Müller'].map(n=>(
                <span key={n} className="font-display font-bold text-white">{n}</span>
              ))}
            </div>
          </div>
        </div>

        {/* FEATURES */}
        <section id="funktionen" className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{color:'#9d5cf6'}}>Funktionen</p>
            <h2 className="font-display font-bold text-4xl mb-4" style={{letterSpacing:'-0.02em'}}>Alles was Ihr Telefon braucht</h2>
            <p className="text-lg mb-14 max-w-xl" style={{color:'rgba(241,238,255,0.55)'}}>Von intelligenter Gesprächsführung bis zur automatischen Terminbuchung.</p>
            <div className="grid md:grid-cols-3 gap-px rounded-xl overflow-hidden" style={{background:'rgba(255,255,255,0.08)'}}>
              {features.map((f,i)=>(
                <div key={f.title} className="p-8 transition-colors" style={{background:i===0?'#1e1830':'#110e1a'}}
                  onMouseEnter={e=>(e.currentTarget.style.background='#1e1830')}
                  onMouseLeave={e=>(e.currentTarget.style.background=i===0?'#1e1830':'#110e1a')}>
                  <div className="text-2xl mb-4">{f.icon}</div>
                  <h3 className="font-display font-semibold text-base mb-2 text-white">{f.title}</h3>
                  <p className="text-sm leading-relaxed" style={{color:'rgba(241,238,255,0.55)'}}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BAND */}
        <div className="py-20 px-6 text-center" style={{background:'linear-gradient(135deg,rgba(124,58,237,0.15),rgba(157,92,246,0.08))',borderTop:'1px solid rgba(124,58,237,0.2)',borderBottom:'1px solid rgba(124,58,237,0.2)'}}>
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4">Bereit, keinen Anruf mehr zu verpassen?</h2>
          <p className="mb-8 text-lg" style={{color:'rgba(241,238,255,0.55)'}}>Starten Sie in 30 Minuten. Keine IT-Kenntnisse erforderlich.</p>
          <Link href="/kontakt" className="inline-block px-8 py-3.5 rounded-full font-medium text-white"
            style={{background:'#7c3aed',boxShadow:'0 0 40px rgba(124,58,237,0.4)'}}>
            Jetzt Demo anfragen
          </Link>
        </div>

        {/* FAQ */}
        <section className="py-24 px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{color:'#9d5cf6'}}>FAQ</p>
            <h2 className="font-display font-bold text-4xl" style={{letterSpacing:'-0.02em'}}>Häufige Fragen</h2>
          </div>
          <div className="max-w-2xl mx-auto space-y-px rounded-xl overflow-hidden" style={{outline:'1px solid rgba(255,255,255,0.08)'}}>
            {[
              ['Wie schnell bin ich startklar?','In der Regel innerhalb von 30–60 Minuten. Rufumleitung einrichten, Assistent konfigurieren – fertig.'],
              ['Klingt der Assistent wie ein Mensch?','Ja. Unsere KI-Stimmen sind auf höchste Natürlichkeit ausgelegt. Die meisten Anrufer bemerken keinen Unterschied.'],
              ['Was passiert mit meinen Daten?','Alle Daten werden DSGVO-konform in Deutschland verarbeitet. Wir geben keine Daten weiter.'],
              ['Kann ich jederzeit kündigen?','Ja, alle Pakete sind monatlich kündbar. Keine Mindestlaufzeit, keine versteckten Klauseln.'],
            ].map(([q,a])=>(
              <details key={q} className="group" style={{background:'#110e1a'}}>
                <summary className="flex justify-between items-center px-6 py-5 cursor-pointer font-medium text-white list-none">
                  {q}
                  <span className="text-xl transition-transform group-open:rotate-45" style={{color:'rgba(241,238,255,0.3)'}}>+</span>
                </summary>
                <p className="px-6 pb-5 text-sm leading-relaxed" style={{color:'rgba(241,238,255,0.55)'}}>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
