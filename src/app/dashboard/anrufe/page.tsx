'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'

const demoCalls = [
  { id: '1', caller_number: '+49 711 234 567', duration_seconds: 252, status: 'answered', topic: 'Terminanfrage', created_at: new Date().toISOString() },
  { id: '2', caller_number: '+49 89 456 789', duration_seconds: 165, status: 'answered', topic: 'Allgemeine Anfrage', created_at: new Date(Date.now() - 3600000).toISOString() },
  { id: '3', caller_number: 'Unbekannt', duration_seconds: 0, status: 'missed', topic: '—', created_at: new Date(Date.now() - 7200000).toISOString() },
  { id: '4', caller_number: '+49 30 987 654', duration_seconds: 90, status: 'answered', topic: 'Rückrufbitte', created_at: new Date(Date.now() - 86400000).toISOString() },
  { id: '5', caller_number: '+49 211 333 444', duration_seconds: 302, status: 'answered', topic: 'Terminanfrage', created_at: new Date(Date.now() - 90000000).toISOString() },
  { id: '6', caller_number: '+49 69 111 222', duration_seconds: 198, status: 'answered', topic: 'Produktfrage', created_at: new Date(Date.now() - 172800000).toISOString() },
  { id: '7', caller_number: '+49 40 555 666', duration_seconds: 175, status: 'answered', topic: 'Terminanfrage', created_at: new Date(Date.now() - 180000000).toISOString() },
  { id: '8', caller_number: '+49 351 777 888', duration_seconds: 0, status: 'missed', topic: '—', created_at: new Date(Date.now() - 259200000).toISOString() },
]

function formatDuration(s: number) { return s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} min` : '—' }
function formatTime(iso: string) { return new Date(iso).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) }

export default function AnrufePage() {
  const [calls, setCalls] = useState(demoCalls)
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const { data } = await supabase.from('calls').select('*').eq('customer_id', user.id).order('created_at', { ascending: false })
      if (data && data.length > 0) setCalls(data)
    }
    load()
  }, [])

  return (
    <div>
      <h1 className="font-head text-2xl font-bold mb-8">Alle Anrufe</h1>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/8">
              <th className="text-left px-5 py-3 text-xs text-white/30 font-medium uppercase tracking-wider">Status</th>
              <th className="text-left px-5 py-3 text-xs text-white/30 font-medium uppercase tracking-wider">Nummer</th>
              <th className="text-left px-5 py-3 text-xs text-white/30 font-medium uppercase tracking-wider">Thema</th>
              <th className="text-left px-5 py-3 text-xs text-white/30 font-medium uppercase tracking-wider">Zeit</th>
              <th className="text-left px-5 py-3 text-xs text-white/30 font-medium uppercase tracking-wider">Dauer</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {calls.map(call => (
              <tr key={call.id} className="hover:bg-white/3 transition-colors">
                <td className="px-5 py-3.5">
                  <span className={`inline-flex items-center gap-1.5 text-xs px-2 py-1 rounded-full ${call.status === 'answered' ? 'bg-green-500/10 text-green-300' : 'bg-red-500/10 text-red-300'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${call.status === 'answered' ? 'bg-green-400' : 'bg-red-400'}`} />
                    {call.status === 'answered' ? 'Beantwortet' : 'Verpasst'}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-white font-medium">{call.caller_number}</td>
                <td className="px-5 py-3.5 text-white/50">{call.topic}</td>
                <td className="px-5 py-3.5 text-white/40 text-xs">{formatTime(call.created_at)}</td>
                <td className="px-5 py-3.5 text-white/40 text-xs">{formatDuration(call.duration_seconds)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
