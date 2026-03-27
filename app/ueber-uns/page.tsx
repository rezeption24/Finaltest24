import Navbar from '@/components/marketing/Navbar'
import Footer from '@/components/marketing/Footer'

const team = [
  {initials:'MK',name:'Max Kaufmann',role:'CEO & Co-Founder',bio:'Ex-Unternehmensberater mit 10 Jahren Erfahrung in KI und Automatisierung.',color:'from-purple-600 to-purple-400'},
  {initials:'SH',name:'Sarah Hofer',role:'CTO & Co-Founder',bio:'Spezialistin für Sprachverarbeitung und Machine Learning, vorher bei Deepmind.',color:'from-teal-600 to-teal-400'},
  {initials:'TM',name:'Tom Müller',role:'Head of Product',bio:'Produktentwickler mit Leidenschaft für intuitive UX und kundenzentriertes Design.',color:'from-amber-600 to-amber-400'},
  {initials:'LB',name:'Laura Beck',role:'Head of Customer Success',bio:'Sorgt dafür, dass jeder Kunde den maximalen Nutzen aus Rezeption24 zieht.',color:'from-pink-600 to-pink-400'},
]

export default function UeberUns() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{color:'#9d5cf6'}}>Über uns</p>
          <h1 className="font-display font-bold mb-6" style={{fontSize:'clamp(2rem,4vw,3rem)',letterSpacing:'-0.02em',maxWidth:'20ch'}}>
            Wir glauben: Kein Anruf sollte verloren gehen
          </h1>
          <div className="grid md:grid-cols-2 gap-12 mb-20 items-start">
            <div>
              <p className="text-base leading-relaxed mb-4" style={{color:'rgba(241,238,255,0.65)'}}>
                Rezeption24 wurde 2024 in Stuttgart gegründet, mit einer einfachen Mission: Jedem Unternehmen – egal wie klein – die Möglichkeit geben, professionell und rund um die Uhr erreichbar zu sein.
              </p>
              <p className="text-base leading-relaxed" style={{color:'rgba(241,238,255,0.65)'}}>
                Als Gründer haben wir selbst erlebt, wie frustrierend es ist, Kunden zu verlieren weil niemand ans Telefon geht. Mit den neuesten Entwicklungen in der Sprach-KI haben wir eine Lösung gebaut, die sich wie ein echter Mitarbeiter anfühlt – zu einem Bruchteil der Kosten.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 rounded-2xl p-6" style={{background:'#1e1830',border:'1px solid rgba(255,255,255,0.08)'}}>
              {[['500+','Unternehmen'],['2M+','Anrufe'],['98%','Zufriedenheit'],['2024','Gegründet']].map(([n,l])=>(
                <div key={l}>
                  <div className="font-display font-bold text-3xl mb-1" style={{color:'#9d5cf6'}}>{n}</div>
                  <div className="text-sm" style={{color:'rgba(241,238,255,0.4)'}}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{color:'#9d5cf6'}}>Team</p>
          <h2 className="font-display font-bold text-3xl mb-10" style={{letterSpacing:'-0.02em'}}>Die Menschen hinter Rezeption24</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {team.map(t=>(
              <div key={t.name} className="rounded-2xl p-6 text-center" style={{background:'#1e1830',border:'1px solid rgba(255,255,255,0.08)'}}>
                <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center font-display font-bold text-xl text-white bg-gradient-to-br ${t.color}`}>{t.initials}</div>
                <h3 className="font-semibold text-white mb-1">{t.name}</h3>
                <p className="text-xs mb-3" style={{color:'#c084fc'}}>{t.role}</p>
                <p className="text-sm" style={{color:'rgba(241,238,255,0.5)',lineHeight:'1.6'}}>{t.bio}</p>
              </div>
            ))}
          </div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{color:'#9d5cf6'}}>Werte</p>
          <h2 className="font-display font-bold text-3xl mb-8" style={{letterSpacing:'-0.02em'}}>Was uns antreibt</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {t:'Ehrlichkeit',d:'Wir versprechen nur was wir halten können. Keine übertriebenen Versprechen, keine versteckten Kosten.'},
              {t:'Qualität',d:'Lieber weniger Features, die wirklich gut funktionieren, als viele die halbherzig umgesetzt sind.'},
              {t:'Datenschutz',d:'DSGVO ist kein Buzzword für uns. Alle Daten bleiben in Deutschland, immer.'},
              {t:'Partnerschaft',d:'Wir sehen uns als Partner unserer Kunden, nicht als Software-Anbieter. Ihr Erfolg ist unser Erfolg.'},
            ].map(v=>(
              <div key={v.t} className="rounded-2xl p-6" style={{background:'#1e1830',border:'1px solid rgba(255,255,255,0.08)'}}>
                <h3 className="font-display font-semibold mb-2" style={{color:'#c084fc'}}>{v.t}</h3>
                <p className="text-sm" style={{color:'rgba(241,238,255,0.55)',lineHeight:'1.65'}}>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
