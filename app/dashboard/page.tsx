'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import Link from 'next/link'

const kpis = [
  {label:'Anrufe gesamt',value:'247',change:'↑ 12%',up:true},
  {label:'Gesprächsminuten',value:'831',change:'↑ 8%',up:true},
  {label:'Verpasste Anrufe',value:'3',change:'↓ 67%',up:true},
  {label:'Ø Gesprächsdauer',value:'3:22',change:'→ stabil',up:null},
]

const calls = [
  {status:'answered',num:'+49 711 234 567',time:'Heute, 09:14 Uhr',topic:'Terminanfrage',dur:'4:12 min'},
  {status:'answered',num:'+49 89 456 789',time:'Heute, 08:52 Uhr',topic:'Allgemeine Anfrage',dur:'2:45 min'},
  {status:'missed',num:'Unbekannte Nummer',time:'Gestern, 18:33 Uhr',topic:'Nicht beantwortet',dur:'—'},
  {status:'answered',num:'+49 30 987 654',time:'Gestern, 15:11 Uhr',topic:'Rückrufbitte',dur:'1:30 min'},
  {status:'answered',num:'+49 211 333 444',time:'Gestern, 11:05 Uhr',topic:'Terminanfrage',dur:'5:02 min'},
]

const bars = [52,68,45,80,60,90,72]
const days = ['Mo','Di','Mi','Do','Fr','Sa','So']

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [tab, setTab] = useState('overview')
  const router = useRouter()

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({data}) => {
      if (!data.user) router.push('/login')
      else setUser(data.user)
    })
  }, [router])

  async function logout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/')
  }

  if (!user) return <div className="min-h-screen flex items-center justify-center" style={{background:'#0a0812',color:'#f1eeff'}}>Laden...</div>

  const sidebarLinks = [
    {id:'overview',icon:'▦',label:'Dashboard'},
    {id:'calls',icon:'☎',label:'Anrufe'},
    {id:'minutes',icon:'◷',label:'Minuten'},
    {id:'settings',icon:'⚙',label:'Einstellungen'},
  ]

  return (
    <div style={{background:'#0a0812',minHeight:'100vh',display:'flex'}}>
      {/* Sidebar */}
      <aside style={{width:'220px',background:'#110e1a',borderRight:'1px solid rgba(255,255,255,0.08)',padding:'1.5rem 0.75rem',display:'flex',flexDirection:'column',position:'fixed',top:0,bottom:0}}>
        <Link href="/" className="font-display font-bold text-lg px-3 mb-8 block" style={{color:'#f1eeff'}}>
          Rezeption<span style={{color:'#9d5cf6'}}>24</span>
        </Link>
        <div className="text-xs uppercase tracking-widest px-3 mb-2" style={{color:'rgba(241,238,255,0.25)'}}>Übersicht</div>
        {sidebarLinks.map(l=>(
          <button key={l.id} onClick={()=>setTab(l.id)}
            className="flex items-center gap-2.5 w-full px-3 py-2.5 rounded-lg text-sm mb-0.5 transition-all text-left"
            style={{background: tab===l.id ? 'rgba(124,58,237,0.15)' : 'transparent', color: tab===l.id ? '#f1eeff' : 'rgba(241,238,255,0.5)'}}>
            <span>{l.icon}</span>{l.label}
          </button>
        ))}
        <button onClick={logout} className="flex items-center gap-2 px-3 py-2.5 text-sm mt-auto w-full rounded-lg transition-all"
          style={{color:'rgba(241,238,255,0.3)'}}>
          ← Abmelden
        </button>
      </aside>

      {/* Main */}
      <main style={{marginLeft:'220px',padding:'2.5rem',flex:1}}>

        {/* OVERVIEW */}
        {tab==='overview' && <>
          <div className="flex items-center justify-between mb-8">
            <h1 className="font-display font-bold text-2xl text-white">Guten Morgen 👋</h1>
            <div className="flex gap-2">
              {['7 Tage','30 Tage','90 Tage'].map((p,i)=>(
                <button key={p} className="text-xs px-3 py-1.5 rounded-full transition-all"
                  style={{background: i===0 ? '#7c3aed' : 'transparent', color: i===0 ? '#fff' : 'rgba(241,238,255,0.5)', border: i===0 ? 'none' : '1px solid rgba(255,255,255,0.1)'}}>
                  {p}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-4 mb-6">
            {kpis.map(k=>(
              <div key={k.label} className="rounded-xl p-5" style={{background:'#1e1830',border:'1px solid rgba(255,255,255,0.08)'}}>
                <div className="text-xs uppercase tracking-wider mb-2" style={{color:'rgba(241,238,255,0.35)'}}>{k.label}</div>
                <div className="font-display font-bold text-3xl text-white mb-1">{k.value}</div>
                <div className="text-xs" style={{color: k.up===true ? '#4ade80' : k.up===false ? '#f87171' : 'rgba(241,238,255,0.3)'}}>{k.change}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="col-span-2 rounded-xl p-6" style={{background:'#1e1830',border:'1px solid rgba(255,255,255,0.08)'}}>
              <h3 className="text-sm mb-4" style={{color:'rgba(241,238,255,0.5)'}}>Anrufe pro Tag (letzte 7 Tage)</h3>
              <div className="flex items-end gap-1.5" style={{height:'100px'}}>
                {bars.map((h,i)=>(
                  <div key={i} className="flex-1 rounded-t" style={{height:`${h}%`,background: i===6 ? '#7c3aed' : 'rgba(124,58,237,0.25)',transition:'background 0.2s'}}/>
                ))}
              </div>
              <div className="flex gap-1.5 mt-1">
                {days.map(d=><span key={d} className="flex-1 text-center text-xs" style={{color:'rgba(241,238,255,0.3)'}}>{d}</span>)}
              </div>
            </div>
            <div className="rounded-xl p-6" style={{background:'#1e1830',border:'1px solid rgba(255,255,255,0.08)'}}>
              <h3 className="text-sm mb-5" style={{color:'rgba(241,238,255,0.5)'}}>Paket-Nutzung</h3>
              {[['Anrufe','247','500',49],['Minuten','831','2000',42]].map(([l,v,max,pct])=>(
                <div key={String(l)} className="mb-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span style={{color:'rgba(241,238,255,0.5)'}}>{l}</span>
                    <span className="text-white font-medium">{v} / {max}</span>
                  </div>
                  <div className="h-2 rounded-full" style={{background:'rgba(255,255,255,0.06)'}}>
                    <div className="h-full rounded-full" style={{width:`${pct}%`,background:'linear-gradient(90deg,#7c3aed,#9d5cf6)'}}/>
                  </div>
                </div>
              ))}
              <div className="mt-4 px-3 py-2.5 rounded-lg text-xs" style={{background:'rgba(34,197,94,0.08)',border:'1px solid rgba(34,197,94,0.15)',color:'#86efac'}}>
                ✓ Professional · bis 01.04.2025
              </div>
            </div>
          </div>
          <div className="rounded-xl p-6" style={{background:'#1e1830',border:'1px solid rgba(255,255,255,0.08)'}}>
            <h3 className="text-sm mb-4" style={{color:'rgba(241,238,255,0.5)'}}>Letzte Anrufe</h3>
            <div className="space-y-3">
              {calls.map((c,i)=>(
                <div key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{background:'#0a0812'}}>
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{background: c.status==='answered' ? '#4ade80' : '#f87171'}}/>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-white">{c.num}</div>
                    <div className="text-xs mt-0.5" style={{color:'rgba(241,238,255,0.35)'}}>{c.time} · {c.topic}</div>
                  </div>
                  <div className="text-xs" style={{color:'rgba(241,238,255,0.4)'}}>{c.dur}</div>
                </div>
              ))}
            </div>
          </div>
        </>}

        {/* CALLS TAB */}
        {tab==='calls' && <>
          <h1 className="font-display font-bold text-2xl text-white mb-8">Alle Anrufe</h1>
          <div className="rounded-xl p-6" style={{background:'#1e1830',border:'1px solid rgba(255,255,255,0.08)'}}>
            <div className="space-y-3">
              {[...calls,...calls].map((c,i)=>(
                <div key={i} className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{background:'#0a0812'}}>
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{background: c.status==='answered' ? '#4ade80' : '#f87171'}}/>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-white">{c.num}</div>
                    <div className="text-xs mt-0.5" style={{color:'rgba(241,238,255,0.35)'}}>{c.time} · {c.topic}</div>
                  </div>
                  <div className="text-xs" style={{color:'rgba(241,238,255,0.4)'}}>{c.dur}</div>
                </div>
              ))}
            </div>
          </div>
        </>}

        {/* MINUTES TAB */}
        {tab==='minutes' && <>
          <h1 className="font-display font-bold text-2xl text-white mb-8">Minuten-Übersicht</h1>
          <div className="grid grid-cols-4 gap-4 mb-6">
            {[['Diesen Monat','831 min','↑ 8%',true],['Kontingent','2.000 min','Professional',null],['Verbraucht','41.5%','Im grünen Bereich',true],['Ø pro Anruf','3:22','→ stabil',null]].map(([l,v,c,up])=>(
              <div key={String(l)} className="rounded-xl p-5" style={{background:'#1e1830',border:'1px solid rgba(255,255,255,0.08)'}}>
                <div className="text-xs uppercase tracking-wider mb-2" style={{color:'rgba(241,238,255,0.35)'}}>{l}</div>
                <div className="font-display font-bold text-2xl text-white mb-1">{v}</div>
                <div className="text-xs" style={{color: up===true ? '#4ade80' : 'rgba(241,238,255,0.3)'}}>{c}</div>
              </div>
            ))}
          </div>
          <div className="rounded-xl p-6" style={{background:'#1e1830',border:'1px solid rgba(255,255,255,0.08)'}}>
            <h3 className="text-sm mb-4" style={{color:'rgba(241,238,255,0.5)'}}>Monatlicher Verbrauch (letzte 6 Monate)</h3>
            <div className="flex items-end gap-2" style={{height:'120px'}}>
              {[55,70,48,82,65,42].map((h,i)=>(
                <div key={i} className="flex-1 rounded-t" style={{height:`${h}%`,background: i===5 ? '#7c3aed' : 'rgba(124,58,237,0.25)'}}/>
              ))}
            </div>
            <div className="flex gap-2 mt-2">
              {['Okt','Nov','Dez','Jan','Feb','Mär'].map(m=><span key={m} className="flex-1 text-center text-xs" style={{color:'rgba(241,238,255,0.3)'}}>{m}</span>)}
            </div>
          </div>
        </>}

        {/* SETTINGS TAB */}
        {tab==='settings' && <>
          <h1 className="font-display font-bold text-2xl text-white mb-8">Einstellungen</h1>
          <div className="rounded-xl p-6 mb-4" style={{background:'#1e1830',border:'1px solid rgba(255,255,255,0.08)'}}>
            <h3 className="text-sm font-medium text-white mb-5">Assistent konfigurieren</h3>
            <div style={{display:'flex',flexDirection:'column',gap:'1rem',maxWidth:'480px'}}>
              {[['Name des Assistenten','Lisa','text'],['E-Mail für Zusammenfassungen',user.email,'email']].map(([l,v,t])=>(
                <div key={String(l)}>
                  <label className="block text-xs uppercase tracking-wider mb-1.5" style={{color:'rgba(241,238,255,0.35)'}}>{l}</label>
                  <input type={String(t)} defaultValue={String(v)} style={{width:'100%',padding:'0.7rem 1rem',borderRadius:'10px',border:'1px solid rgba(255,255,255,0.12)',background:'#0a0812',color:'#f1eeff',fontFamily:'inherit',fontSize:'0.875rem',outline:'none'}}/>
                </div>
              ))}
              <div>
                <label className="block text-xs uppercase tracking-wider mb-1.5" style={{color:'rgba(241,238,255,0.35)'}}>Stimme</label>
                <select style={{width:'100%',padding:'0.7rem 1rem',borderRadius:'10px',border:'1px solid rgba(255,255,255,0.12)',background:'#0a0812',color:'#f1eeff',fontFamily:'inherit',fontSize:'0.875rem',outline:'none'}}>
                  <option>Lisa (weiblich, freundlich)</option>
                  <option>Max (männlich, professionell)</option>
                  <option>Sophie (weiblich, neutral)</option>
                </select>
              </div>
              <button className="px-6 py-2.5 rounded-full text-sm font-medium text-white self-start" style={{background:'#7c3aed'}}>Speichern</button>
            </div>
          </div>
          <div className="rounded-xl p-6" style={{background:'#1e1830',border:'1px solid rgba(255,255,255,0.08)'}}>
            <h3 className="text-sm font-medium text-white mb-5">Benachrichtigungen</h3>
            <div style={{display:'flex',flexDirection:'column',gap:'0.85rem'}}>
              {['E-Mail nach jedem Anruf','Benachrichtigung bei verpasstem Anruf','Wöchentliche Zusammenfassung'].map((l,i)=>(
                <label key={l} style={{display:'flex',alignItems:'center',gap:'0.75rem',fontSize:'0.875rem',color:'rgba(241,238,255,0.6)',cursor:'pointer'}}>
                  <input type="checkbox" defaultChecked={i<2} style={{width:'16px',height:'16px',accentColor:'#7c3aed'}}/>{l}
                </label>
              ))}
            </div>
          </div>
        </>}
      </main>
    </div>
  )
}
