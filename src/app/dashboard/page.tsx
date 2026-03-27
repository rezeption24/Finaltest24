'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { TrendingUp, Phone, Clock, AlertCircle } from 'lucide-react'

type Call = {
  id: string
  caller_number: string
  duration_seconds: number
  status: string
  topic: string
  created_at: string
}

type Customer = {
  company_name: string
  plan: string
  plan_calls_limit: number
  plan_minutes_limit: number
}

// Demo data fallback
const demoCalls: Call[] = [
  { id: '1', caller_number: '+49 711 234 567', duration_seconds: 252, status: 'answered', topic: 'Terminanfrage', created_at: new Date().toISOString() },
  { id: '2', caller_number: '+49 89 456 789', duration_seconds: 165, status: 'answered', topic: 'Allgemeine Anfrage', created_at: new Date(Date.now() - 3600000).toISOString() },
  { id: '3', caller_number: 'Unbekannt', duration_seconds: 0, status: 'missed', topic: '—', created_at: new Date(Date.now() - 7200000).toISOString() },
  { id: '4', caller_number: '+49 30 987 654', duration_seconds: 90, status: 'answered', topic: 'Rückrufbitte', created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: '5', caller_number: '+49 211 333 444', duration_seconds: 302, status: 'answered', topic: 'Terminanfrage', created_at: new Date(Date.now() - 90000000).toISOString() },
]

const demoCustomer: Customer = {
  company_name: 'Demo GmbH',
  plan: 'professional',
  plan_calls_limit: 500,
  plan_minutes_limit: 2000,
}

const barHeights = [52, 68, 45, 80, 60, 90, 72]
const barDays = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So']

function formatDuration(s: number) {
  if (!s) return '—'
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} min`
}

function formatTime(iso: string) {
  const d = new Date(iso)
  return d.toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
}

export default function DashboardPage() {
  const [calls, setCalls] = useState<Call[]>(demoCalls)
  const [customer, setCustomer] = useState<Customer>(demoCustomer)
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data: c } = await supabase.from('customers').select('*').eq('id', user.id).single()
      if (c) setCustomer(c)

      const { data: cl } = await supabase.from('calls').select('*').eq('customer_id', user.id).order('created_at', { ascending: false }).limit(20)
      if (cl && cl.length > 0) setCalls(cl)
    }
    load()
  }, [])

  const totalCalls = calls.length
  const answeredCalls = calls.filter(c => c.status === 'answered').length
  const missedCalls = calls.filter(c => c.status === 'missed').length
  const totalMinutes = Math.round(calls.reduce((a, c) => a + c.duration_seconds, 0) / 60)
  const callsPercent = Math.round((totalCalls / customer.plan_calls_limit) * 100)
  const minutesPercent = Math.round((totalMinutes / customer.plan_minutes_limit) * 100)

  const kpis = [
    { label: 'Anrufe gesamt', value: totalCalls, change: '↑ 12%', up: true, icon: Phone },
    { label: 'Gesprächsminuten', value: `${totalMinutes} min`, change: '↑ 8%', up: true, icon: Clock },
    { label: 'Verpasste Anrufe', value: missedCalls, change: '↓ 67%', up: true, icon: AlertCircle },
    { label: 'Beantwortet', value: `${Math.round((answeredCalls / Math.max(totalCalls, 1)) * 100)}%`, change: '→ stabil', up: false, icon: TrendingUp },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-head text-2xl font-bold">Guten Tag, {customer.company_name} 👋</h1>
          <p className="text-white/40 text-sm mt-1">Paket: <span className="text-accent3 capitalize">{customer.plan}</span></p>
        </div>
        <div className="flex gap-2">
          {['7 Tage', '30 Tage', '90 Tage'].map((p, i) => (
            <button key={p} className={`text-xs px-3 py-1.5 rounded-full border transition-all ${i === 0 ? 'bg-accent border-accent text-white' : 'border-white/15 text-white/40 hover:text-white'}`}>{p}</button>
          ))}
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map(k => (
          <div key={k.label} className="card p-5">
            <div className="text-xs text-white/30 uppercase tracking-wider mb-2">{k.label}</div>
            <div className="font-head text-3xl font-bold mb-1">{k.value}</div>
            <div className={`text-xs flex items-center gap-1 ${k.up ? 'text-green-400' : 'text-white/30'}`}>{k.change} vs. Vorwoche</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-4">
        {/* Chart */}
        <div className="card p-6 lg:col-span-3">
          <h3 className="text-sm font-medium text-white/40 mb-4">Anrufe pro Tag (letzte 7 Tage)</h3>
          <div className="flex items-end gap-1.5 h-24">
            {barHeights.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className={`w-full rounded-t-md transition-colors ${i === 6 ? 'bg-accent' : 'bg-accent/25 hover:bg-accent/50'}`} style={{ height: `${h}%` }} />
              </div>
            ))}
          </div>
          <div className="flex gap-1.5 mt-1">
            {barDays.map(d => <div key={d} className="flex-1 text-center text-xs text-white/25">{d}</div>)}
          </div>
        </div>

        {/* Usage */}
        <div className="card p-6 lg:col-span-2">
          <h3 className="text-sm font-medium text-white/40 mb-5">Paket-Nutzung</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-white/40">Anrufe</span>
                <span className="text-white font-medium">{totalCalls} / {customer.plan_calls_limit}</span>
              </div>
              <div className="h-2 bg-white/6 rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-accent to-accent2" style={{ width: `${callsPercent}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-white/40">Minuten</span>
                <span className="text-white font-medium">{totalMinutes} / {customer.plan_minutes_limit}</span>
              </div>
              <div className="h-2 bg-white/6 rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-gradient-to-r from-accent to-accent2" style={{ width: `${minutesPercent}%` }} />
              </div>
            </div>
          </div>
          <div className="mt-5 bg-green-500/8 border border-green-500/20 rounded-xl p-3 text-xs text-green-300">
            ✓ {customer.plan.charAt(0).toUpperCase() + customer.plan.slice(1)} Paket aktiv
          </div>
        </div>
      </div>

      {/* Recent calls */}
      <div className="card p-6">
        <h3 className="text-sm font-medium text-white/40 mb-4">Letzte Anrufe</h3>
        <div className="space-y-2">
          {calls.slice(0, 8).map(call => (
            <div key={call.id} className="flex items-center gap-3 bg-bg3 rounded-xl px-4 py-3 text-sm">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${call.status === 'answered' ? 'bg-green-400' : 'bg-red-400'}`} />
              <div className="flex-1">
                <div className="font-medium text-white">{call.caller_number}</div>
                <div className="text-xs text-white/30">{formatTime(call.created_at)} · {call.topic}</div>
              </div>
              <div className="text-xs text-white/40 ml-auto">{formatDuration(call.duration_seconds)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
