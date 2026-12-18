import { Fragment, useRef, useState } from 'react'
import { BookOpen, Check, Copy, FileText, Github, ArrowLeft, ArrowRight, X, Maximize2, Minus, ChevronDown, ChevronUp } from 'lucide-react'
import { publications } from '../siteConfig'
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

function PaperDialog({index, select}) {
  const dialog = useRef(null)
  const [zoom,setZoom] = useState(false)
  useModalDialog(dialog)
  const p = publications[index]
  const change = delta => {
    setZoom(false)
    select((index+delta+publications.length)%publications.length)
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
        <span>{index+1} / {publications.length}</span>
        <button className="research-next" aria-label="Next paper" onClick={()=>change(1)}>Next<ArrowRight/></button>
        <button aria-label="Close paper preview" onClick={()=>select(null)}><X/></button>
      </div>
    </div>
    <div className="research-scroll" key={p.id}>
      <div className="study-heading">
        <p className="study-eyebrow">{p.tags.join(' · ')}</p>
        <div className="study-title-row"><h2 id="study-title">{p.name}</h2><p className="study-venue">{p.venue} {p.year}</p></div>
        <p className="study-subtitle">{p.title}</p>
        <div className="study-byline">
          <p className="study-authors"><Authors p={p}/>{p.equal && <><br/>* Equal contribution</>}</p>
          <Links p={p}/>
        </div>
        <p className="paper-summary">{p.summary}</p>
        <figure className={'study-figure' + (zoom?' is-expanded':'')}>
          <div className="study-figure-scroll" tabIndex={zoom?0:undefined}>
            <img src={p.image} alt={p.name+' research figure'} style={{filter:'none',mixBlendMode:'normal'}}/>
          </div>
          <figcaption>
            <a href={p.image} target="_blank" rel="noreferrer">Open full-size figure ↗</a>
            <button aria-expanded={zoom} onClick={()=>setZoom(!zoom)}>{zoom?<><Minus/>Fit figure</>:<><Maximize2/>Enlarge</>}</button>
          </figcaption>
        </figure>
      </div>
    </div>
  </dialog>
}

export default function Publications() {
  const [preview, setPreview] = useState(null)
  const [showAll,setShowAll] = useState(() => publications.slice(3).some(p => location.hash === "#"+p.id))
  const list = showAll ? publications : publications.slice(0,3)
  return <section id="publications">
    <div className="pub-heading">
      <h2 className="card-title">Publications</h2>
      <button className="show-list" aria-expanded={showAll} onClick={()=>setShowAll(!showAll)}>
        {showAll?'Selected':'All ('+publications.length+')'}{showAll?<ChevronUp/>:<ChevronDown/>}
      </button>
    </div>
    <div className="publications-list">
      {list.map((p,i) => <article key={p.id} id={p.id} className="publication-card">
        <button aria-label={'View '+p.name+' figure and summary'} className="figure-trigger" aria-haspopup="dialog" onClick={()=>setPreview(i)}>
          <img className="publication-image" src={p.thumb} alt="" loading={i===0?'eager':'lazy'}/>
        </button>
        <div className="publication-content">
          <div className="publication-venue">
            <span className={'venue-tag'+(p.venue==='arXiv'?' preprint':'')}>{p.venue} ’{String(p.year).slice(-2)}</span>
            {p.equal && <span className="venue-tag ccf">* Equal contribution</span>}
          </div>
          <h3 className="publication-title"><button className="publication-abstract-trigger" aria-haspopup="dialog" onClick={()=>setPreview(i)}>{p.title}</button></h3>
          <div className="publication-author-row"><div className="publication-authors"><Authors p={p}/></div></div>
          <div className="publication-tags">{p.tags.map(tag=><span className="tag-item-show" key={tag}>{tag}</span>)}</div>
          <Links p={p}/>
        </div>
      </article>)}
    </div>
    <button className="all-papers" aria-expanded={showAll} onClick={()=>{
      if (showAll) document.getElementById('publications').scrollIntoView()
      setShowAll(!showAll)
    }}>{showAll?'Show selected publications':'View all '+publications.length+' publications'}{showAll?<ChevronUp/>:<ChevronDown/>}</button>
    {preview!==null && <PaperDialog index={preview} select={setPreview}/>}
  </section>
}
