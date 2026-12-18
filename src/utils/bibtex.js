const titles = {
  ICLR:'International Conference on Learning Representations',
  KDD:'Proceedings of the ACM SIGKDD Conference on Knowledge Discovery and Data Mining',
  ICML:'International Conference on Machine Learning',
  CVPR:'Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition',
  AAAI:'Proceedings of the AAAI Conference on Artificial Intelligence',
  NeurIPS:'Advances in Neural Information Processing Systems',
  'ACM MM':'Proceedings of the ACM International Conference on Multimedia',
  'IEEE TNNLS':'IEEE Transactions on Neural Networks and Learning Systems'
}
export function bibtex(p) {
  const key = p.authors[0].split(' ').at(-1).toLowerCase()+p.year+p.id.replaceAll('-','')
  const preprint = p.status === 'preprint'
  const journal = p.venue === 'IEEE TNNLS'
  const fields = {
    title: '{'+p.title+'}',
    author: p.authors.join(' and '),
    ...preprint ? {eprint:p.url.split('/').pop(), archivePrefix:'arXiv'} :
        {[journal ? 'journal':'booktitle']:titles[p.venue] || p.venue},
    year:p.year, ...(p.doi && {doi:p.doi}), url:p.url
  }
  return '@'+(preprint?'misc':journal?'article':'inproceedings')+'{'+key+',\n'+
    Object.entries(fields).map(([k,v]) => '  '+k+' = {' + v + '}').join(',\n')+'\n}'
}
