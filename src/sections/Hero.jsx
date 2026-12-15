import { motion } from 'framer-motion'
import { ArrowDown, ExternalLink, ShoppingBag } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Hero() {
  return <section id="inicio" className="hero section-shell">
    <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
    <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
      <span className="availability"><i/> PORTAFOLIO PROFESIONAL</span>
      <p className="hero-intro">Hola, soy</p>
      <h1>{profile.name.split(' ').slice(0, 2).join(' ')}<br/><span>{profile.name.split(' ').slice(2).join(' ')}</span></h1>
      <h2>{profile.role}</h2>
      <p className="hero-description">{profile.summary}</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#proyectos">Explorar proyectos <ArrowDown size={17}/></a>
        <a className="button button-outline" href="#qroarte"><ShoppingBag size={17}/> Conocer QroArte</a>
      </div>
      <div className="social-links">
        <a href={profile.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok Shop"><ExternalLink/> TikTok Shop</a>
        <a href={profile.facebook} target="_blank" rel="noreferrer" aria-label="Facebook Marketplace"><ExternalLink/> Marketplace</a>
        <span>{profile.location}</span>
      </div>
    </motion.div>
    <motion.div className="hero-visual" initial={{ opacity: 0, scale: .88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
      <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
      <div className="profile-frame"><img src={profile.profileImage} alt="Fotografía de perfil de Juan Arturo"/></div>
      <div className="floating-chip chip-top"> &lt;/&gt; Desarrollo</div>
      <div className="floating-chip chip-bottom">✦ Tecnología e innovación</div>
    </motion.div>
  </section>
}