import { motion } from 'framer-motion'
import { BriefcaseBusiness, GraduationCap, MapPin } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { education, experience } from '../data/portfolio'

export default function Timeline() {
  return <section id="trayectoria" className="section-shell section-pad">
    <SectionTitle eyebrow="MI RECORRIDO" title="Formación y experiencia" text="Etapas relevantes de mi desarrollo académico y profesional."/>
    <div className="timeline-grid">
      <div><h3 className="column-heading"><GraduationCap/> Formación académica</h3>{education.map(item => <motion.article className="timeline-card" key={item.title} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}><span className="timeline-period">{item.period}</span><h4>{item.title}</h4><strong>{item.subtitle}</strong><p>{item.description}</p><small><MapPin size={14}/>{item.location}</small></motion.article>)}</div>
      <div><h3 className="column-heading"><BriefcaseBusiness/> Experiencia</h3>{experience.map(item => <motion.article className="timeline-card" key={item.title} initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}><span className="timeline-period">{item.period}</span><h4>{item.title}</h4><strong>{item.subtitle}</strong><p>{item.description}</p></motion.article>)}</div>
    </div>
    <div className="map-placeholder"><div className="map-grid"/><div className="map-pin"><MapPin size={24}/></div><div className="map-caption"><strong>Querétaro, México</strong><span>Mapa ilustrativo — pendiente de integrar Google Maps.</span></div></div>
  </section>
}