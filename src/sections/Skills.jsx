import { motion } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'
import { skillGroups } from '../data/portfolio'

export default function Skills() {
  return <section id="tecnologias" className="section-shell section-pad">
    <SectionTitle eyebrow="TECNOLOGÍAS" title="Aprendo creando" text="Estas categorías reunirán ejercicios y proyectos prácticos. No representan por sí solas experiencia laboral."/>
    <div className="skills-grid">{skillGroups.map((skill, i) => <motion.article className="skill-card" key={skill.name} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .07 }} whileHover={{ y: -7 }}><span className="skill-icon" style={{'--accent': skill.color}}>{skill.icon}</span><h3>{skill.name}</h3><p>{skill.description}</p><a href="#proyectos">Ver ejercicios <span>↗</span></a></motion.article>)}</div>
  </section>
}