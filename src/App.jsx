import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Marquee from './components/Marquee.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Experience from './sections/Experience.jsx'
import Projects from './sections/Projects.jsx'
import HowIBuild from './sections/HowIBuild.jsx'
import ResumeAndEducation from './sections/ResumeAndEducation.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main>
        <Hero />
        <About />
        <Marquee />
        <Skills />
        <Experience />
        <Projects />
        <HowIBuild />
        <ResumeAndEducation />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
