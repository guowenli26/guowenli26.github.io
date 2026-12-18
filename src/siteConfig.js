import newsItems from '../config/news.json'
import paperList from '../config/publications.json'
import projectsData from '../config/projects.json'
import heroData from '../config/hero.json'
import about from '../config/about.json'
import education from '../config/education.json'
import awards from '../config/awards.json'
import profileImage from './assets/guowen-li.jpg'
import { bibtex } from './utils/bibtex'

const media = import.meta.glob('./assets/**/*.png', {eager:true, import:'default'})
const thumbs = import.meta.glob('./thumbs/**/*.webp', {eager:true, import:'default'})
export const publications = paperList.map(p => ({
  ...p, image: media['./assets/publications/'+p.id+'.png'],
  thumb: thumbs['./thumbs/publications/'+p.id+'.webp'], citation: bibtex(p)
}))
export const projects = projectsData.map(p => ({...p, image: thumbs['./thumbs/projects/'+p.id+'.webp']}))
export const hero = {...heroData, profileImage}
export const site = {copyrightName: hero.name}
export const isSectionVisible = section => section.enabled && section.items.length > 0
export { newsItems, about, education, awards }
