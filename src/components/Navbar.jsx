import { useState } from 'react'
import { Menu, X, Code2 } from 'lucide-react'

const links = [
  ['Inicio', '#inicio'], ['Sobre mí', '#sobre-mi'], ['Trayectoria', '#trayectoria'], ['QroArte', '#qroarte'],
  ['Tecnologías', '#tecnologias'], ['Proyectos', '#proyectos'], ['Contacto', '#contacto']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return <header className="navbar">
    <a className="brand" href="#inicio"><span className="brand-mark"><Code2 size={19}/></span> JAFM<span className="brand-dot">.</span></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Abrir menú">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'}>
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
  </header>
}