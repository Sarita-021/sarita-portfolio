import { ArrowUpRight, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/portfolio'

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = project.icon
  return (
    <article className={`project-card ${project.className} ${project.featured ? 'project-featured' : ''}`}>
      <div className="project-card-top">
        <span className="project-index">0{index + 1} / PROJECT</span>
        <div className="project-icon"><Icon size={21} strokeWidth={1.6} /></div>
      </div>
      <div className="project-art" aria-hidden="true"><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-core"><Icon size={36} strokeWidth={1.2} /></div></div>
      <div className="project-content">
        <span className="eyebrow">{project.category}</span>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <div className="tag-list">{project.stack.slice(0, 4).map((item) => <span className="tag" key={item}>{item}</span>)}</div>
        <div className="project-actions">
          <Link to={`/projects/${project.slug}`} className="text-link">Explore case study <ArrowUpRight size={15} /></Link>
          {project.github && <a className="icon-link" href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub`}><Github size={16} /></a>}
        </div>
      </div>
    </article>
  )
}
