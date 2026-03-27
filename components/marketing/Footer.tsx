import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{background:'#110e1a',borderTop:'1px solid rgba(255,255,255,0.08)'}} className="px-6 pt-12 pb-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="font-display font-bold text-lg text-white mb-2">Rezeption24</div>
            <p className="text-sm" style={{color:'rgba(241,238,255,0.4)',lineHeight:'1.6'}}>KI-Telefonassistent für moderne Unternehmen. Rund um die Uhr erreichbar.</p>
          </div>
          {[
            {title:'Produkt',links:[['Setup','/setup'],['Preise','/preise'],['Branchen','/branchen']]},
            {title:'Unternehmen',links:[['Über uns','/ueber-uns'],['Kontakt','/kontakt']]},
            {title:'Rechtliches',links:[['Impressum','/impressum'],['Datenschutz','/datenschutz'],['AGB','/agb']]},
          ].map(col=>(
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{color:'rgba(241,238,255,0.3)'}}>{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map(([label,href])=>(
                  <li key={label}><Link href={href} className="text-sm transition-colors" style={{color:'rgba(241,238,255,0.5)'}}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-6 flex justify-between items-center text-xs" style={{borderTop:'1px solid rgba(255,255,255,0.08)',color:'rgba(241,238,255,0.3)'}}>
          <span>© 2025 Rezeption24 GmbH</span>
          <span>Made in Germany 🇩🇪</span>
        </div>
      </div>
    </footer>
  )
}
