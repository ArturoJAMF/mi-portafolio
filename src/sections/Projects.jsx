import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { projects } from '../data/portfolio'

const categories = ['Todos', 'HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'MySQL', 'React Native', 'React']
export default function Projects() {
  const [active, setActive] = useState('Todos')
  const visible = useMemo(() => projects.filter(p => active === 'Todos' || p.category === active || p.tags.includes(active)), [active])
  return <section id="proyectos" className="section-shell section-pad projects-section">
    <SectionTitle eyebrow="TRABAJO PRÁCTICO" title="Proyectos y ejercicios" text="Una selección de prácticas y desarrollos. Sustituye las tarjetas de ejemplo por tus proyectos reales."/>
    <div className="filter-row">{categories.map(c => <button key={c} className={active === c ? 'filter active' : 'filter'} onClick={() => setActive(c)}>{c}</button>)}</div>
    <div className="projects-grid">{visible.map((project, i) => <motion.article layout className="project-card" key={project.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }}><div className="project-preview"><span className="preview-code">{project.category === 'Python' ? 'Py' : project.category === 'React' ? '⚛' : '</>'}</span><span className="preview-label">{project.category}</span></div><div className="project-content"><span className="project-status">{project.status}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links">{project.link ? <a href={project.link} target="_blank" rel="noreferrer"><Github size={16}/> Código <ExternalLink size={14}/></a> : <span><Github size={16}/> Agrega tu repositorio</span>}</div></div></motion.article>)}</div>
  </section>
}