import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, Expand, X } from 'lucide-react'
import { useModalDialog } from '../hooks/useModalDialog'
import { countThisPage, service, started, statsUrl, summarizeVisits } from '../utils/visits'
import atlas from '../assets/land.json'
import points from '../assets/region-points.json'
import '../css/VisitorMap.css'

const format = new Intl.NumberFormat('en-US')
const names = new Intl.DisplayNames(['en'], { type: 'region' })
const date = new Intl.DateTimeFormat('en-GB', { day:'numeric', month:'short', year:'numeric', timeZone:'UTC' })
const since = date.format(new Date(started))
const report = statsUrl(Date.now()).replace('/siteStats?', '/show?')

function World({ rows, active, large = false }) {
  return <svg className="visitor-world" viewBox="0 0 600 306" aria-hidden="true">
    <path className="visitor-grid" d={atlas.grid} fill="none" strokeWidth=".9"/>
    <path className="visitor-land" d={atlas.land} fillRule="evenodd"/>
    {rows.filter(r=>r.point).map(({code,point:[x,y],name,views})=>{
      const r = (large ? 3.5 : 6) + Math.min(7, Math.log2(views)*.9)
      return <g key={code} transform={'translate('+x+','+y+')'} className={'visitor-point'+(code===active?' selected':'')}>
        <title>{name} · {format.format(views)} {views===1?'view':'views'}</title>
        <circle r={r+4} fill="currentColor" opacity=".22"/>
        <circle r={r} fill="currentColor" strokeWidth={large?1.2:2} stroke="var(--page-bg)"/>
      </g>
    })}
  </svg>
}

function VisitorDetails({ rows, stats, close }) {
  const dialog = useRef(null)
  const [focus, setFocus] = useState(null)
  useModalDialog(dialog)
  const unknown = stats && stats.total - rows.reduce((sum,row)=>sum+row.views,0)
  const selected = rows.find(r=>r.code===focus)
  return createPortal(<dialog ref={dialog} className="visitor-dialog" aria-labelledby="map-title"
    onCancel={close} onClick={e=>{if(e.target===dialog.current)close()}}>
    <div className="visitor-body">
      <div className="visitor-heading">
        <h2 id="map-title">Visitor map</h2>
        <button onClick={close} aria-label="Close visitor map"><X size={20}/></button>
      </div>
      <div className="visit-dates">Since {since} · {stats?format.format(stats.total)+' page '+(stats.total===1?'view':'views'):'Statistics unavailable'}</div>
      <div className="visitor-focus">
        <World rows={rows} large active={focus}/>
        {selected && <span className="visitor-caption">{selected.name} · {format.format(selected.views)}</span>}
      </div>
      {stats && stats.total>0 ? <div className="visitor-breakdown">
        <div className="visitor-row-title"><span>Country or region</span><span>Page views</span></div>
        <div className="visitor-rows">
          {rows.map(row=><button key={row.code} type="button" className="visitor-row"
            aria-pressed={focus===row.code} onClick={()=>setFocus(focus===row.code ? null : row.code)}>
            <span>{row.name}</span><b>{format.format(row.views)}</b>
          </button>)}
          {unknown>0 && <div className="visitor-row"><span>Location unavailable</span><b>{format.format(unknown)}</b></div>}
        </div>
      </div> : <p className="visitor-empty">{stats?'The first visits will appear after the next map update.':'The map could not load its latest snapshot. See the source below.'}</p>}
      <p className="visitor-notice">Each dot represents a country or region estimated from IP addresses. Counts include repeat views and refresh about every three hours. No individual IP addresses appear on this map.</p>
      <div className="visitor-source">
        <a href={report} target="_blank" rel="noreferrer">LibreCounter <ArrowUpRight size={14}/></a>
        {stats && <time dateTime={stats.updated}>Last change {date.format(new Date(stats.updated))} · {stats.updated.slice(11,16)} UTC</time>}
      </div>
    </div>
  </dialog>,document.body)
}

export default function VisitorMap() {
  const [stats,setStats] = useState(undefined)
  const [open,setOpen] = useState(false)
  useEffect(()=>{
    const controller = new AbortController()
    fetch('/visitor-stats.json',{signal:controller.signal,cache:'no-cache'})
      .then(response=>response.json()).then(data=>{
        if (!Number.isFinite(Date.parse(data.updated))) throw new Error('Missing snapshot time')
        setStats({...summarizeVisits(data),updated:new Date(data.updated).toISOString()})
      }).catch(()=>{ if(!controller.signal.aborted)setStats(null) })
    return ()=>controller.abort()
  },[])
  const rows = Object.entries(stats?.byCountry ?? {}).filter(([code])=>points[code]).map(([code,views])=>({
    code,views,point:points[code],name:names.of(code)
  })).sort((a,b)=>b.views-a.views || a.name.localeCompare(b.name))
  return <>
    <button type="button" className="visitor-mini" onClick={()=>setOpen(true)} aria-haspopup="dialog"
      title="See visits by country or region">
      <span className="visitor-label">Visitor map <Expand size={12} aria-hidden="true"/></span>
      <World rows={rows}/>
      <span className="visitor-summary">
        {stats?<span><b>{format.format(stats.total)}</b> {stats.total===1?'view':'views'}</span>:<span>{stats===null?'View report':'Loading…'}</span>}
        <span>Since {since}</span>
      </span>
    </button>
    {open && <VisitorDetails rows={rows} stats={stats} close={()=>setOpen(false)}/>}
    {import.meta.env.PROD && countThisPage(location,navigator) &&
      <img hidden width="1" height="1" alt="" referrerPolicy="origin" src={service+'/hidden.svg'} fetchPriority="low"/>}
  </>
}
