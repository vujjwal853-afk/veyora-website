import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Showreel from './components/Showreel'
import Skills from './components/Skills'
import Tools from './components/Tools'
import Workflow from './components/Workflow'
import { Marquee, ScrollProgress } from './components/ui'
import { categories } from './data/projects'

export default function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee items={categories} />
        <About />
        <Showreel />
        <Projects />
        <Skills />
        <Tools />
        <Workflow />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
