import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-bg2 border-t border-white/8 pt-12 pb-8 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-2 md:col-span-1">
            <div className="font-head font-bold text-lg mb-2">Rezeption24</div>
            <p className="text-sm text-white/40 leading-relaxed">KI-Telefonassistent für moderne Unternehmen. Rund um die Uhr erreichbar.</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">Produkt</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li><Link href="/marketing/funktionen" className="hover:text-white transition-colors">Funktionen</Link></li>
              <li><Link href="/marketing/setup" className="hover:text-white transition-colors">Setup</Link></li>
              <li><Link href="/marketing/preise" className="hover:text-white transition-colors">Preise</Link></li>
              <li><Link href="/marketing/branchen" className="hover:text-white transition-colors">Branchen</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">Unternehmen</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li><Link href="/marketing/ueber-uns" className="hover:text-white transition-colors">Über uns</Link></li>
              <li><Link href="/marketing/kontakt" className="hover:text-white transition-colors">Kontakt</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">Rechtliches</h4>
            <ul className="space-y-2 text-sm text-white/50">
              <li><Link href="#" className="hover:text-white transition-colors">Impressum</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Datenschutz</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">AGB</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/8 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-white/30">
          <span>© 2025 Rezeption24 GmbH. Alle Rechte vorbehalten.</span>
          <span>Made with ♥ in Germany 🇩🇪</span>
        </div>
      </div>
    </footer>
  )
}
