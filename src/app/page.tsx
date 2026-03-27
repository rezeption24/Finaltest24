import Nav from '@/components/marketing/Nav'
import Footer from '@/components/marketing/Footer'
import Link from 'next/link'
import { Check, Phone, Calendar, FileText, ArrowRight, Shield, Globe, Clock } from 'lucide-react'

export default function Home() {
  return (
    <>
      <Nav />
      <main className="pt-16">

        {/* HERO */}
        <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-24 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-accent/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent3/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/25 text-accent3 text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-accent2 animate-pulse" />
              Maßgeschneiderter KI-Telefonassistent
            </div>

            <h1 className="font-head text-6xl md:text-8xl font-extrabold tracking-tight leading-[1.04] mb-6">
              Ihr Telefon.<br />
              <span className="bg-gradient-to-r from-accent3 via-accent2 to-accent bg-clip-text text-transparent">
                Unsere KI.
              </span><br />
              Betriebsbereit.
            </h1>

            <p className="text-xl text-white/55 max-w-2xl mx-auto mb-10 leading-relaxed">
              Rezeption24 entwickelt und implementiert Ihren individuellen KI-Telefonassistenten – gemeinsam mit Ihnen, abgestimmt auf Ihre Prozesse.
            </p>

            <div className="flex flex-wrap gap-4 justify-center mb-14">
              <Link href="/marketing/kontakt" className="btn-primary text-base px-8 py-4">
                Kostenlose Beratung →
              </Link>
              <Link href="/marketing/setup" className="btn-ghost text-base px-8 py-4">
                Setup entdecken
              </Link>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-white/40">
              {['DSGVO-konform', 'EU-Server', 'Betriebsbereit', 'Persönliche Beratung'].map(t => (
                <span key={t} className="flex items-center gap-2">
                  <Check size={14} className="text-accent2" />{t}
                </span>
              ))}
            </div>
          </div>

          {/* Floating UI mockup */}
          <div className="relative z-10 mt-16 w-full max-w-sm mx-auto">
            <div className="bg-card border border-white/10 rounded-2xl p-4 text-left shadow-2xl">
              <div className="flex items-center gap-3 mb-3 pb-3 border-b border-white/8">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                  <Phone size={14} className="text-accent2" />
                </div>
                <div>
                  <div className="text-sm font-medium">Eingehender Anruf</div>
                  <div className="text-xs text-white/40">+49 89 123 456 78</div>
                </div>
                <div className="ml-auto w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              </div>
              <div className="space-y-2 text-xs text-white/60">
                <div className="flex items-center gap-2"><span className="text-accent3">✓</span> Anliegen erkannt: Terminbuchung</div>
                <div className="flex items-center gap-2"><span className="text-accent3">✓</span> Kalender geprüft: Slot verfügbar</div>
                <div className="flex items-center gap-2"><span className="text-accent3">✓</span> Termin gebucht: 14.03. um 10:00</div>
              </div>
              <div className="mt-3 pt-3 border-t border-white/8 flex items-center gap-2 text-xs text-white/40">
                <Check size={12} className="text-green-400" />
                Termin bestätigt & Zusammenfassung gesendet · 47 Sek.
              </div>
            </div>
          </div>
        </section>

        {/* STATS */}
        <div className="border-y border-white/8 bg-bg2">
          <div className="max-w-3xl mx-auto grid grid-cols-4 divide-x divide-white/8">
            {[
              { n: '24/7', l: 'Verfügbarkeit', green: true },
              { n: '<2s', l: 'Reaktionszeit' },
              { n: '98%', l: 'Erkennungsrate' },
              { n: '15+', l: 'Sprachen' },
            ].map(s => (
              <div key={s.l} className="py-6 text-center">
                <div className={`font-head text-2xl font-bold ${s.green ? 'text-green-400' : 'text-white'}`}>{s.n}</div>
                <div className="text-xs text-white/30 mt-1 uppercase tracking-wider">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* FEATURES */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="section-tag">Funktionen</div>
            <h2 className="section-heading max-w-xl">Alles was Ihr Telefon braucht</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/8 rounded-2xl overflow-hidden mt-12">
              {[
                { icon: Phone, title: 'Natürliche Gespräche', desc: 'Kein roboterhafter Klang. Echte Konversation – versteht Kontext, reagiert flexibel.' },
                { icon: Calendar, title: 'Terminbuchung', desc: 'Kalenderintegration inklusive. Termine direkt im Gespräch buchen.' },
                { icon: FileText, title: 'Sofort-Zusammenfassung', desc: 'Nach jedem Anruf: präzise Zusammenfassung per E-Mail oder im Dashboard.' },
                { icon: ArrowRight, title: 'Intelligente Weiterleitung', desc: 'Dringende Anrufe landen sofort bei der richtigen Person.' },
                { icon: Globe, title: '15+ Sprachen', desc: 'Akzentfrei in Deutsch, Englisch, Türkisch, Arabisch und vielen mehr.' },
                { icon: Shield, title: 'DSGVO-konform', desc: 'Alle Daten auf EU-Servern. Datenschutz ist bei uns kein Buzzword.' },
              ].map(f => (
                <div key={f.title} className="bg-bg2 hover:bg-bg3 transition-colors p-8 group">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                    <f.icon size={18} className="text-accent2" />
                  </div>
                  <h3 className="font-head font-semibold text-base mb-2">{f.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BAND */}
        <section className="bg-gradient-to-r from-accent/15 to-accent3/8 border-y border-accent/20 py-20 px-6 text-center">
          <h2 className="font-head text-4xl font-bold mb-4">Bereit, keinen Anruf mehr zu verpassen?</h2>
          <p className="text-white/55 text-lg mb-8 max-w-xl mx-auto">Starten Sie in 30 Minuten. Keine IT-Kenntnisse erforderlich. 14 Tage kostenlos.</p>
          <Link href="/marketing/kontakt" className="btn-primary text-base px-8 py-4">Jetzt Demo anfragen</Link>
        </section>

      </main>
      <Footer />
    </>
  )
}
