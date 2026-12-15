import { motion } from 'framer-motion'
import { BriefcaseBusiness, GraduationCap, Lightbulb } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { profile } from '../data/portfolio'

const highlights = [
  { icon: GraduationCap, title: 'Formación', text: 'Ingeniería en Sistemas Computacionales' },
  { icon: BriefcaseBusiness, title: 'Experiencia', text: 'Comercio electrónico y atención al cliente' },
  { icon: Lightbulb, title: 'Intereses', text: 'Desarrollo de software y soluciones digitales' },
]
export default function About() {
  return <section id="sobre-mi" className="section-shell section-pad">
    <SectionTitle eyebrow="CONÓCEME" title="Sobre mí" text="Una combinación de conocimientos tecnológicos, iniciativa y experiencia práctica."/>
    <div className="about-grid">
      <motion.div className="about-text" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <h3>Aprender, construir y mejorar.</h3><p>{profile.about}</p>
        <p>Mi objetivo es integrarme a un entorno profesional donde pueda aportar mis conocimientos, seguir desarrollándome y participar en proyectos que generen valor.</p>
      </motion.div>
      <div className="highlight-list">{highlights.map(({icon: Icon, title, text}) => <motion.article className="highlight-card" key={title} whileHover={{ x: 6 }}><span><Icon/></span><div><h4>{title}</h4><p>{text}</p></div></motion.article>)}</div>
    </div>
  </section>
}