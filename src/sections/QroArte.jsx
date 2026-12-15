import { motion } from 'framer-motion'
import { ExternalLink, ShoppingBag, Star, Truck, MessageCircle } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import { profile, qroarteStats } from '../data/portfolio'

export default function QroArte() {
  return <section id="qroarte" className="section-shell section-pad qroarte-section">
    <SectionTitle eyebrow="EXPERIENCIA REAL DE NEGOCIO" title="QroArte · Comercio electrónico" text="Experiencia práctica administrando una tienda en plataformas digitales, atendiendo clientes y coordinando pedidos y entregas."/>
    <div className="qroarte-intro">
      <div className="qroarte-brand"><span className="qroarte-symbol"><ShoppingBag/></span><div><h3>QroArte</h3><p>Fundador y comerciante electrónico · 2020–actualidad</p></div></div>
      <p>Gestión de operaciones comerciales en TikTok Shop y Facebook Marketplace, desde la publicación de productos hasta la atención al cliente y la coordinación logística.</p>
      <div className="qroarte-links">
        <a href={profile.tiktok} target="_blank" rel="noreferrer">Ver tienda en TikTok Shop <ExternalLink size={16}/></a>
        <a href={profile.facebook} target="_blank" rel="noreferrer">Ver perfil de Facebook Marketplace <ExternalLink size={16}/></a>
      </div>
    </div>
    <div className="qroarte-stats">{qroarteStats.map((stat, i) => <motion.article key={stat.label} className="qroarte-stat" initial={{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05}}><strong>{stat.value}</strong><span>{stat.label}</span><small>{stat.note}</small></motion.article>)}</div>
    <div className="qroarte-proof">
      <figure><img src="/qroarte-tiktok.webp" alt="Captura de la tienda QroArte en TikTok Shop, donde se muestran 535 vendidos"/><figcaption>TikTok Shop · 535 vendidos mostrados en el perfil.</figcaption></figure>
      <figure><img src="/qroarte-facebook-profile.webp" alt="Perfil de Arturo Jfm en Facebook Marketplace"/><figcaption>Facebook Marketplace · perfil de vendedor activo con 68 seguidores.</figcaption></figure>
      <figure><img src="/qroarte-facebook-reviews.webp" alt="Calificaciones y puntos fuertes del perfil de Facebook Marketplace"/><figcaption>Facebook Marketplace · calificación de 4.8 sobre 5 con 29 calificaciones.</figcaption></figure>
    </div>
    <p className="qroarte-footnote">Las cifras e imágenes corresponden a las capturas compartidas para este portafolio. Las métricas de cada plataforma se presentan por separado y pueden cambiar con el tiempo.</p>
  </section>
}
