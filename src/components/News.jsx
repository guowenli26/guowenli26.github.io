import { Fragment } from 'react'
import { newsItems, publications } from '../siteConfig'
import '../css/News.css'

const papersById = new Map(publications.map(paper => [paper.id, paper]))

export default function News() {
  return <section className="News" id="news">
    <h2 className="card-title">News</h2>
    <ul className="news-list" tabIndex={0} aria-label="Paper acceptances">
      {newsItems.map(({date,venue,papers}) => <li key={date+venue}>
        <span className="news-time">{date}</span>
        <div className="news-content">
          {papers.map((id,i) => {
            const p = papersById.get(id)
            return <Fragment key={id}>
              {i>0 && (i===papers.length-1 ? ' and ' : ', ')}
              <a className="news-ref" href={p.url} title={p.title} aria-label={p.title} target="_blank" rel="noreferrer">{p.name}</a>
            </Fragment>
          })}
          {papers.length===1?' was':' were'} accepted {venue==='IEEE TNNLS'?'by':'at'} <strong>{venue}</strong>.
        </div>
      </li>)}
    </ul>
  </section>
}
