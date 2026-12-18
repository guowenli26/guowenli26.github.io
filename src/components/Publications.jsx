import { Fragment, useRef, useState } from 'react'
import { BookOpen, Check, Copy, FileText, Github, ArrowLeft, ArrowRight, X, Maximize2, Minus, CloudSun } from 'lucide-react'
import { publications } from '../siteConfig'
import { areas, groupsFor, byArea } from '../utils/publicationGroups'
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
        <div className="study-title-row"><h2 id="study-title">{p.name}</h2><p className="study-venue">{p.venue} {p.year}{p.status==='accepted' && ' · Accepted'}</p></div>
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
            {p.status==='preprint' && <span className="preprint-role">{p.authors[0]==='Guowen Li'?'First author':'Co-author'}</span>}
            {p.equal && <span className="venue-tag ccf">* Equal contribution</span>}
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
    <div className="pub-heading">
      <h2 className="card-title" id="publications-heading">Publications</h2>
      <span className="pub-total" aria-live="polite">{list.length} {list.length===1?'work':'works'}</span>
    </div>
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
        {group.id==='preprint' ? group.label : group.label + ' · Accepted'}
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
