import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, existsSync} from 'node:fs'
import {bibtex} from '../src/utils/bibtex.js'
import {areas,byArea,groupsFor,categoryFor} from '../src/utils/publicationGroups.js'

const config = name => JSON.parse(readFileSync('config/'+name+'.json','utf8'))
test('Every publication links to its figure, primary source, PDF and distinct citation',()=>{
  const papers = config('publications')
  const unique = new Set()
  for (const p of papers) {
    assert(p.authors.includes('Guowen Li'))
    assert(p.title && p.summary && p.tags.length && p.venue && p.name)
    assert(existsSync('src/assets/publications/'+p.id+'.png'))
    for(const url of [p.url,p.pdf,p.profile_entry,p.code].filter(Boolean)) assert.equal(new URL(url).protocol,'https:')
    const bib=bibtex(p)
    assert(bib.includes(p.title) && bib.includes(p.authors.join(' and ')))
    unique.add(bib.split(',')[0])
  }
  assert.equal(unique.size,papers.length)
})
test('Local portrait, CV and project images are available',()=>{
  assert(existsSync('src/assets/guowen-li.jpg'))
  assert(readFileSync('public/Guowen-Li-CV.pdf').subarray(0,4).toString()==='%PDF')
  for (const p of config('projects')) assert(existsSync('src/assets/projects/'+p.id+'.png'))
})

test('Each work is counted once in a research area and publication group',()=>{
  const papers = config('publications')
  const topicIds = [...areas.slice(1).map(a=>a.id), 'other']
  const grouped = topicIds.flatMap(id=>groupsFor(papers,id).flatMap(g=>g.items))
  const all = groupsFor(papers,'all').flatMap(g=>g.items)
  assert.deepEqual(all.map(p=>p.id).sort(),papers.map(p=>p.id).sort())
  assert.equal(new Set(papers.map(p=>p.id)).size,papers.length)
  assert.deepEqual(grouped.map(p=>p.id).sort(),papers.map(p=>p.id).sort())
  assert.equal(byArea(papers,'all').length,papers.length)
  assert.equal(categoryFor({status:'accepted',authors:['X','Guowen Li'],equal:['X','Guowen Li']}),'first')
  assert.equal(categoryFor({status:'preprint',authors:['Guowen Li']}),'preprint')
  for(const p of papers){
    assert(['accepted','published','preprint'].includes(p.status))
    assert.equal(p.venue==='arXiv',categoryFor(p)==='preprint')
    assert(p.figure.alt && p.figure.label)
  }
})
test('News links only to accepted and published work at the matching venue',()=>{
  const papers = config('publications')
  const announcements=config('news')
  for(const item of announcements) for(const id of item.papers){
    const p=papers.find(x=>x.id===id)
    assert(p && p.status!=='preprint' && item.venue.startsWith(p.venue))
  }
  assert.deepEqual(announcements.flatMap(i=>i.papers).sort(),
    papers.filter(p=>p.status!=='preprint').map(p=>p.id).sort())
})

test('Venue ratings follow publication status and reserve journal quartiles for TNNLS', async()=>{
  const {venueRating}=await import('../src/utils/venueRatings.js')
  for (const paper of config('publications')) {
    const rating=venueRating(paper)
    if (paper.status==='preprint') assert.equal(rating,null)
    else if (paper.venue==='IEEE TNNLS') assert.deepEqual(rating,{ccf:'B',index:'SCIE',quartile:'Q1'})
    else assert.deepEqual(rating,{ccf:'A'},paper.venue)
  }
  assert.equal(venueRating({venue:'ICLR',status:'preprint'}),null)
  assert.equal(venueRating({venue:'Unknown',status:'published'}),null)
})
