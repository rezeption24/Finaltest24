export default function MinutenPage() {
  const bars = [55, 70, 48, 82, 65, 42]
  const months = ['Okt', 'Nov', 'Dez', 'Jan', 'Feb', 'Mär']

  return (
    <div>
      <h1 className="font-head text-2xl font-bold mb-8">Minuten-Übersicht</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Diesen Monat', value: '831 min' },
          { label: 'Kontingent', value: '2.000 min' },
          { label: 'Verbraucht', value: '41.5%' },
          { label: 'Ø pro Anruf', value: '3:22 min' },
        ].map(k => (
          <div key={k.label} className="card p-5">
            <div className="text-xs text-white/30 uppercase tracking-wider mb-2">{k.label}</div>
            <div className="font-head text-2xl font-bold">{k.value}</div>
          </div>
        ))}
      </div>
      <div className="card p-6">
        <h3 className="text-sm font-medium text-white/40 mb-5">Monatlicher Verbrauch</h3>
        <div className="flex items-end gap-3 h-32">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1">
              <div className={`w-full rounded-t-md ${i === bars.length - 1 ? 'bg-accent' : 'bg-accent/25 hover:bg-accent/50'} transition-colors`} style={{ height: `${h}%` }} />
            </div>
          ))}
        </div>
        <div className="flex gap-3 mt-1">
          {months.map(m => <div key={m} className="flex-1 text-center text-xs text-white/25">{m}</div>)}
        </div>
      </div>
    </div>
  )
}
