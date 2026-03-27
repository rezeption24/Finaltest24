import Navbar from '@/components/marketing/Navbar'
import Footer from '@/components/marketing/Footer'
import Link from 'next/link'

const plans = [
  {name:'Starter',price:'49',desc:'Ideal für Einzelunternehmer und kleine Teams',popular:false,features:['Bis zu 100 Anrufe / Monat','E-Mail-Zusammenfassungen','1 Stimmprofil','Deutsch & Englisch','Basis-Dashboard','E-Mail Support']},
  {name:'Professional',price:'149',desc:'Für wachsende Unternehmen mit hohem Anrufvolumen',popular:true,features:['Bis zu 500 Anrufe / Monat','Vollständiges Dashboard & Analytik','Kalenderintegration (Google, Outlook)','5 Sprachen inklusive','CRM-Anbindung','Priorität-Support','Anruf-Aufzeichnungen (opt-in)']},
  {name:'Enterprise',price:null,desc:'Individuelle Lösungen für große Organisationen',popular:false,features:['Unbegrenzte Anrufe','Eigene KI-Stimme & Branding','API-Zugang & Webhooks','15+ Sprachen','Dedizierter Account Manager','SLA-Garantie','On-Premise möglich']},
]

export default function Preise() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{color:'#9d5cf6'}}>Preise</p>
          <h1 className="font-display font-bold mb-4" style={{fontSize:'clamp(2rem,4vw,3rem)',letterSpacing:'-0.02em'}}>Transparent. Fair. Skalierbar.</h1>
          <p className="text-lg mb-16" style={{color:'rgba(241,238,255,0.55)'}}>Keine Setup-Gebühren. Keine Überraschungen. Monatlich kündbar.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map(p=>(
              <div key={p.name} className="rounded-2xl p-8 relative transition-all"
                style={{background: p.popular ? 'linear-gradient(160deg,rgba(124,58,237,0.15),#1e1830)' : '#1e1830',border: p.popular ? '1px solid rgba(124,58,237,0.5)' : '1px solid rgba(255,255,255,0.08)'}}>
                {p.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold text-white uppercase tracking-widest" style={{background:'#7c3aed'}}>Beliebtestes Paket</div>}
                <div className="text-xs font-semibold uppercase tracking-widest mb-4" style={{color:'rgba(241,238,255,0.4)'}}>{p.name}</div>
                <div className="font-display font-extrabold mb-1" style={{fontSize: p.price ? '2.8rem' : '1.8rem', color:'#f1eeff'}}>
                  {p.price ? <><sup className="text-xl">€</sup>{p.price}<sub className="text-base font-normal" style={{color:'rgba(241,238,255,0.4)'}}> / Monat</sub></> : 'Auf Anfrage'}
                </div>
                <p className="text-sm mb-6 pb-6" style={{color:'rgba(241,238,255,0.45)',borderBottom:'1px solid rgba(255,255,255,0.08)'}}>{p.desc}</p>
                <ul className="space-y-3 mb-8">
                  {p.features.map(f=>(
                    <li key={f} className="flex items-start gap-2 text-sm" style={{color:'rgba(241,238,255,0.7)'}}>
                      <span style={{color:'#9d5cf6',flexShrink:0}}>✓</span>{f}
                    </li>
                  ))}
                </ul>
                <Link href="/kontakt" className="block w-full text-center py-3 rounded-full text-sm font-medium transition-all"
                  style={p.popular ? {background:'#7c3aed',color:'#fff',boxShadow:'0 0 24px rgba(124,58,237,0.3)'} : {border:'1px solid rgba(255,255,255,0.2)',color:'#f1eeff'}}>
                  {p.price ? 'Jetzt starten' : 'Kontakt aufnehmen'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
