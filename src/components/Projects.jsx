import { FaGithub } from "react-icons/fa"
import { projects } from "../siteConfig"
import "../css/Projects.css"

export default function Projects() {
  return <section id="projects" className="projects-section">
    <h2 className="card-title">Selected Projects</h2>
    <div className="project-grid">
      {projects.map(p => <article key={p.id} className="project-card">
        <a className="project-media-frame" href={p.url} target="_blank" rel="noreferrer">
          <img src={p.image} className="project-media" loading="lazy" alt={p.title+' project figure'}/>
        </a>
        <div className="project-body">
          <span className="project-meta">{p.meta}</span><h3>{p.title}</h3><p>{p.text}</p>
          <div className="project-actions"><a className="project-link" href={p.url} target="_blank" rel="noreferrer"><FaGithub/>{p.label}</a></div>
        </div>
      </article>)}
    </div>
  </section>
}
