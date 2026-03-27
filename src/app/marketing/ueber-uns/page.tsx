export default function UeberUnsPage() {
  return (
    <div className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="section-tag">Über uns</div>
        <h1 className="section-heading max-w-2xl">Wir glauben: Kein Anruf sollte verloren gehen</h1>
        <p className="section-sub max-w-2xl mb-16">Rezeption24 wurde 2024 in Stuttgart gegründet, mit einer einfachen Mission: Jedem Unternehmen – egal wie klein – die Möglichkeit geben, professionell und rund um die Uhr erreichbar zu sein.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20 items-center">
          <div>
            <h2 className="font-head text-2xl font-bold mb-4">Unsere Geschichte</h2>
            <p className="text-white/55 leading-relaxed mb-4">Als Gründer haben wir selbst erlebt, wie frustrierend es ist, Kunden zu verlieren weil niemand ans Telefon geht. Gleichzeitig ist eine klassische Telefonzentrale für die meisten kleinen Unternehmen zu teuer.</p>
            <p className="text-white/55 leading-relaxed">Mit den neuesten Entwicklungen in der Sprach-KI haben wir eine Lösung gebaut, die sich wie ein echter Mitarbeiter anfühlt – zu einem Bruchteil der Kosten.</p>
          </div>
          <div className="card p-8 grid grid-cols-2 gap-6">
            {[['500+', 'Unternehmen vertrauen uns'], ['2M+', 'Anrufe bearbeitet'], ['98%', 'Kundenzufriedenheit'], ['2024', 'Gegründet in Stuttgart']].map(([n, l]) => (
              <div key={l}>
                <div className="font-head text-3xl font-bold text-accent2 mb-1">{n}</div>
                <div className="text-xs text-white/40">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20">
          <div className="section-tag">Team</div>
          <h2 className="font-head text-3xl font-bold mb-8">Die Menschen hinter Rezeption24</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { init: 'MK', name: 'Max Kaufmann', role: 'CEO & Co-Founder', bg: 'from-accent to-accent3', desc: 'Ex-Unternehmensberater mit 10 Jahren KI-Erfahrung.' },
              { init: 'SH', name: 'Sarah Hofer', role: 'CTO & Co-Founder', bg: 'from-teal-600 to-teal-400', desc: 'Spezialistin für Sprachverarbeitung, vorher DeepMind.' },
              { init: 'TM', name: 'Tom Müller', role: 'Head of Product', bg: 'from-amber-600 to-amber-400', desc: 'Produktentwickler mit Leidenschaft für UX.' },
              { init: 'LB', name: 'Laura Beck', role: 'Customer Success', bg: 'from-pink-600 to-pink-400', desc: 'Sorgt für maximalen Nutzen bei jedem Kunden.' },
            ].map(t => (
              <div key={t.name} className="card p-6 text-center">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${t.bg} flex items-center justify-center font-head font-bold text-lg mx-auto mb-4`}>{t.init}</div>
                <div className="font-semibold text-sm mb-1">{t.name}</div>
                <div className="text-xs text-accent3 mb-3">{t.role}</div>
                <p className="text-xs text-white/40 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="section-tag">Werte</div>
          <h2 className="font-head text-3xl font-bold mb-8">Was uns antreibt</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              { title: 'Ehrlichkeit', desc: 'Wir versprechen nur was wir halten können. Keine übertriebenen Versprechen, keine versteckten Kosten.' },
              { title: 'Qualität', desc: 'Lieber weniger Features, die wirklich gut funktionieren, als viele die halbherzig umgesetzt sind.' },
              { title: 'Datenschutz', desc: 'DSGVO ist kein Buzzword für uns. Alle Daten bleiben in Deutschland, immer.' },
              { title: 'Partnerschaft', desc: 'Wir sehen uns als Partner unserer Kunden. Ihr Erfolg ist unser Erfolg.' },
            ].map(v => (
              <div key={v.title} className="card p-6">
                <h3 className="font-head font-semibold text-accent3 mb-2">{v.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
