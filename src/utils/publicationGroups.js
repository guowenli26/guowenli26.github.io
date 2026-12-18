export const areas = [
  {id:'all', label:'ALL'},
  {id:'weather', label:'Weather'},
  {id:'federated-learning', label:'Federated Learning'},
  {id:'domain-adaptation', label:'Domain Adaptation'},
]
export const categories = [
  {id:'first', label:'First-author papers', filter:'First author · Accepted'},
  {id:'coauthor', label:'Co-authored papers', filter:'Co-author · Accepted'},
  {id:'preprint', label:'arXiv preprints', filter:'arXiv preprints'},
]
export function categoryFor(p) {
  if (p.status==='preprint') return 'preprint'
  return p.authors[0]==='Guowen Li' || p.equal?.includes('Guowen Li') ? 'first' : 'coauthor'
}
export function byArea(papers,id) {
  return id==='all' ? papers : papers.filter(p => p.area===id)
}
export function groupsFor(papers,area) {
  const filtered=byArea(papers,area)
  return categories.map(category=>({
    ...category, items:filtered.filter(p=>categoryFor(p)===category.id)
  }))
}
