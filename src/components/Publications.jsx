import { Fragment, useRef, useState } from 'react'
import { BookOpen, Check, Copy, FileText, Github, ArrowLeft, ArrowRight, X, Maximize2, Minus, CloudSun, Info } from 'lucide-react'
import { publications } from '../siteConfig'
import { areas, groupsFor, byArea } from '../utils/publicationGroups'
import { ccfDirectory, ieeeList, venueRating } from '../utils/venueRatings'
import { useModalDialog } from '../hooks/useModalDialog'
import '../css/Publications.css'
import '../css/PublicationPreview.css'
import '../css/PaperWindow.css'

function Authors({p}) {
  return p.authors.map((name,i) => <Fragment key={i}>
    {i>0 && ', '}{name==='Guowen Li'? <strong>{name}</strong> : name}
    {p.equal?.includes(name) && <sup title="Equal contribution">*</sup>}
  </Fragment>)
}

function VenueRatings({p}) {
  const rating = venueRating(p)
  if (!rating) return null
  return <span className="venue-ranks">
    <a className="venue-rank" href={ccfDirectory} target="_blank" rel="noreferrer"
      title={p.venue+' · CCF '+rating.ccf+' · 2026 edition'}>CCF {rating.ccf}</a>
    {rating.quartile && <a className="venue-rank journal-rank" href={ieeeList} target="_blank" rel="noreferrer"
      title="Science Citation Index Expanded · 2025 Journal Impact Factor quartile, published in 2026">
      {rating.index} · JCR {rating.quartile}
    </a>}
  </span>
}

function PublicationHeading({papers}) {
  const [open, setOpen] = useState(false)
  const rated = papers.some(venueRating)
  return <>
    <div className="pub-heading">
      <h2 className="card-title" id="publications-heading">Publications</h2>
      <div className="pub-meta">
        {rated && <button type="button" aria-label="Venue ratings" className="ratings-toggle"
          aria-expanded={open} aria-controls="venue-guide" onClick={()=>setOpen(!open)}>
          <Info size={14} aria-hidden="true"/><span>Venue ratings</span>
        </button>}
        <span className="pub-total" aria-live="polite">{papers.length} {papers.length===1?'work':'works'}</span>
      </div>
    </div>
    <div id="venue-guide" className="venue-guide" hidden={!rated || !open}>
      <p><strong>CCF</strong> grades apply to the venue. All years use the <a href={ccfDirectory} target="_blank" rel="noreferrer">2026 China Computer Federation directory</a> (7th edition).</p>
      <p><strong>SCIE</strong> indicates indexing in the Science Citation Index Expanded. <strong>JCR Q1</strong> denotes the top quartile by Journal Impact Factor in the <a href={ieeeList} target="_blank" rel="noreferrer">2026 release</a> (2025 data).</p>
      <p>Accepted papers are marked separately until publication. Preprints carry no venue ratings.</p>
    </div>
  </>
}

function Links({p}) {
  const [status, setStatus] = useState('')
  const timer = useRef()
  async function cite() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(p.citation)
      setStatus('Copied')
      timer.current = setTimeout(()=>setStatus(''),1800)
    } catch {
      setStatus(status==='BibTeX' ? '' : 'BibTeX')
    }
  }
  return <>
    <div className="publication-links">
      <a href={p.url} target="_blank" rel="noreferrer"><BookOpen/>Paper</a>
      <a href={p.pdf} target="_blank" rel="noreferrer"><FileText/>PDF</a>
      {p.code && <a href={p.code} target="_blank" rel="noreferrer"><Github/>{p.id==='tianquan-s2s'?'Project':'Code'}</a>}
      <button type="button" onClick={cite} aria-live="polite" title="Copy BibTeX citation">
        {status==='Copied'?<Check/>:<Copy/>}{status||'Cite'}
      </button>
    </div>
    {status==='BibTeX' && <textarea aria-label="BibTeX citation" readOnly value={p.citation} rows={7} onFocus={e=>e.target.select()}/>}
  </>
}

function PaperDialog({index, select, papers}) {
  const dialog = useRef(null)
  const [zoom,setZoom] = useState(false)
  useModalDialog(dialog)
  const p = papers[index]
  const change = delta => {
    setZoom(false)
    select((index+delta+papers.length)%papers.length)
  }
  return <dialog className="research-preview" ref={dialog} aria-labelledby="study-title" onCancel={()=>select(null)}
    onClick={e=>{if(e.target===dialog.current) select(null)}}
    onKeyDown={e=>{
      if (zoom || e.target.tagName==='TEXTAREA') return
      if(e.key==='ArrowRight') change(1)
      if(e.key==='ArrowLeft') change(-1)
    }}>
    <div className="research-toolbar">
      <button className="research-previous" aria-label="Previous paper" onClick={()=>change(-1)}><ArrowLeft/>Previous</button>
      <div className="research-window-controls">
        <span>{index+1} / {papers.length}</span>
        <button className="research-next" aria-label="Next paper" onClick={()=>change(1)}>Next<ArrowRight/></button>
        <button aria-label="Close paper preview" onClick={()=>select(null)}><X/></button>
      </div>
    </div>
    <div className="research-scroll" key={p.id}>
      <div className="study-heading">
        <p className="study-eyebrow">{p.tags.join(' · ')}</p>
        <div className="study-title-row">
          <h2 id="study-title">{p.name}</h2>
          <div className="study-metadata">
            <p className="study-venue">{p.venue} {p.year}{p.status==='accepted' && ' · Accepted'}{p.status==='published' && ' · Published'}</p>
            <VenueRatings p={p}/>
          </div>
        </div>
        <p className="study-subtitle">{p.title}</p>
        <div className="study-byline">
          <p className="study-authors"><Authors p={p}/>{p.equal && <><br/>* Equal contribution</>}</p>
          <Links p={p}/>
        </div>
        <p className="paper-summary">{p.summary}</p>
        <figure className={'study-figure' + (zoom?' is-expanded':'')}>
          <div className="study-figure-scroll" tabIndex={zoom?0:undefined}>
            <img src={p.image} alt={p.figure.alt} style={{filter:'none',mixBlendMode:'normal'}}/>
          </div>
          <figcaption>
            <a href={p.image} target="_blank" rel="noreferrer">{p.figure.label} · Open full size ↗</a>
            <button aria-expanded={zoom} onClick={()=>setZoom(!zoom)}>{zoom?<><Minus/>Fit figure</>:<><Maximize2/>Enlarge</>}</button>
          </figcaption>
        </figure>
      </div>
    </div>
  </dialog>
}

function PublicationCard({p,first,onOpen}) {
  return <article id={p.id} className="publication-card">
        <button aria-label={'View '+p.name+' figure and summary'} className="figure-trigger" aria-haspopup="dialog" onClick={onOpen}>
          <img className="publication-image" src={p.thumb} alt={p.figure.alt} loading={first?'eager':'lazy'}/>
        </button>
        <div className="publication-content">
          <div className="publication-venue">
            <span className={'venue-tag'+(p.status==='preprint'?' preprint':'')}>{p.venue} {p.year}</span>
            <VenueRatings p={p}/>
            {p.status==='accepted' && <span className="venue-status">Accepted</span>}
            {p.status==='preprint' && <span className="preprint-role">{p.authors[0]==='Guowen Li'?'First author':'Co-author'}</span>}
            {p.equal && <span className="contribution-note">* Equal contribution</span>}
          </div>
          <h4 className="publication-title"><button className="publication-abstract-trigger" aria-haspopup="dialog" onClick={onOpen}>{p.title}</button></h4>
          <div className="publication-author-row"><div className="publication-authors"><Authors p={p}/></div></div>
          <div className="publication-tags">{p.tags.map(tag=><span className="tag-item-show" key={tag}>{tag}</span>)}</div>
          <Links p={p}/>
        </div>
      </article>
}

export default function Publications() {
  const [area,setArea] = useState('all')
  const [kind,setKind] = useState('all')
  const [preview,setPreview] = useState(null)
  const groups = groupsFor(publications,area)
  const visible = groups.filter(g=>g.items.length && (kind==='all'||kind===g.id))
  const list = visible.flatMap(g=>g.items)
  const chooseArea = id => {
    setArea(id)
    setKind('all')
  }

  return <section id="publications" aria-labelledby="publications-heading">
    <PublicationHeading papers={list}/>
    <div className="area-picker" role="group" aria-label="Research area">
      {areas.map(a=><button type="button" key={a.id} aria-pressed={area===a.id} onClick={()=>chooseArea(a.id)}>
        {a.id==='weather' && <CloudSun aria-hidden="true" size={16}/>}
        {a.label}
        {a.id==='weather' && <span className="main-field">Main</span>}
        <span className="area-count">{byArea(publications,a.id).length}</span>
      </button>)}
    </div>
    <div className="role-picker" role="group" aria-label="Authorship and publication status">
      <button type="button" aria-pressed={kind==='all'} onClick={()=>setKind('all')}>All types</button>
      {groups.map(g=><button type="button" key={g.id} aria-pressed={kind===g.id} disabled={!g.items.length}
        onClick={()=>setKind(g.id)}>{g.filter} <span>{g.items.length}</span></button>)}
    </div>
    {visible.map(group=><section className="pub-section" key={group.id} aria-labelledby={'group-'+group.id}>
      <h3 id={'group-'+group.id} className="pub-section-heading">
        {group.label}
        <span>{group.items.length}</span>
      </h3>
      <div className="publications-list">
        {group.items.map(p=><PublicationCard p={p} first={p===list[0]} key={p.id}
          onOpen={()=>setPreview(list.indexOf(p))}/>)}
      </div>
    </section>)}
    {preview!==null && <PaperDialog index={preview} select={setPreview} papers={list}/>}
  </section>
}
