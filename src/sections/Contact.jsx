import { Mail, MapPin, ArrowUpRight, Phone, ExternalLink } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { profile } from '../data/portfolio'

export default function Contact() {
  return <section id="contacto" className="section-shell section-pad contact-section">
    <SectionTitle eyebrow="HABLEMOS" title="¿Trabajamos juntos?" text="Busco oportunidades donde pueda demostrar mis conocimientos, aportar experiencia práctica y continuar desarrollándome profesionalmente."/>
    <div className="contact-card"><div><span className="eyebrow">CONTACTO PROFESIONAL</span><h3>Conectemos.</h3><p>Estoy disponible para conversar sobre oportunidades laborales, proyectos o colaboraciones.</p></div><div className="contact-links">
      <a href={`mailto:${profile.email}`}><Mail/> {profile.email} <ArrowUpRight/></a>
      <a href={`tel:${profile.phone.replaceAll(' ','')}`}><Phone/> {profile.phone} <ArrowUpRight/></a>
      <a href={profile.tiktok} target="_blank" rel="noreferrer"><ExternalLink/> TikTok Shop <ArrowUpRight/></a>
      <a href={profile.facebook} target="_blank" rel="noreferrer"><ExternalLink/> Facebook Marketplace <ArrowUpRight/></a>
      <span><MapPin/> {profile.location}</span>
    </div></div>
  </section>
}
