import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Timeline from './sections/Timeline'
import QroArte from './sections/QroArte'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

export default function App() {
  return <><Navbar/><main><Hero/><About/><Timeline/><QroArte/><Skills/><Projects/><Contact/></main><Footer/></>
}
