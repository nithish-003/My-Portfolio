import './styles/global.css'
import resumePdf from './assets/documents/Nithish_Resume_Formatted.pdf'
import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Projects from './sections/Projects.jsx'
import Experience from './sections/Experience.jsx'
import Certifications from './sections/Certifications.jsx'
import Resume from './sections/Resume.jsx'
import Contact from './sections/Contact.jsx'

function App() {
  return (
    <>
      <Navbar resumeHref={resumePdf} />
      <main>
        <Hero resumeHref={resumePdf} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Resume resumeHref={resumePdf} />
        <Contact />
      </main>
    </>
  )
}

export default App
