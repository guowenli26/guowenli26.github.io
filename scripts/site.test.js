import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync, existsSync} from 'node:fs'
import {bibtex} from '../src/utils/bibtex.js'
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
