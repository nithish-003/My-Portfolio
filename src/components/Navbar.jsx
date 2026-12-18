import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import './Navbar.css'

const navigationLinks = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Resume', id: 'resume' },
  { label: 'Contact', id: 'contact' },
]

function Navbar({ resumeHref }) {
  const [activeSection, setActiveSection] = useState('home')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top)

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id)
        }
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
    )

    const observedSections = new Set()
    const observeSections = () => {
      navigationLinks.forEach(({ id }) => {
        const section = document.getElementById(id)
        if (section && !observedSections.has(section)) {
          observer.observe(section)
          observedSections.add(section)
        }
      })
    }

    observeSections()

    const mutationObserver = new MutationObserver(observeSections)
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    const closeMenuOnDesktop = () => {
      if (window.innerWidth > 1024) {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('resize', closeMenuOnDesktop)
    return () => window.removeEventListener('resize', closeMenuOnDesktop)
  }, [])

  const handleNavigation = (id) => {
    setActiveSection(id)
    setIsMobileMenuOpen(false)
  }

  const renderLinks = (isMobile = false) =>
    navigationLinks.map(({ label, id }) => (
      <motion.a
        key={id}
        className={`nav-link${activeSection === id ? ' is-active' : ''}`}
        href={`#${id}`}
        aria-current={activeSection === id ? 'location' : undefined}
        onClick={() => handleNavigation(id)}
        whileHover={shouldReduceMotion ? undefined : { y: -2 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
      >
        {label}
        {activeSection === id && (
          <motion.span
            className="nav-active-indicator"
            layoutId={isMobile ? 'mobile-active-indicator' : 'desktop-active-indicator'}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 420, damping: 32 }
            }
          />
        )}
      </motion.a>
    ))

  return (
    <motion.header
      className="site-navbar"
      initial={shouldReduceMotion ? false : { opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.55,
        ease: [0.22, 1, 0.36, 1],
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setIsMobileMenuOpen(false)
        }
      }}
    >
      <div className="navbar-inner">
        <a className="brand" href="#home" onClick={() => handleNavigation('home')}>
          <motion.span
            className="brand-dot"
            aria-hidden="true"
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    boxShadow: [
                      '0 0 8px rgba(139, 92, 246, 0.55)',
                      '0 0 14px rgba(59, 130, 246, 0.9)',
                      '0 0 8px rgba(139, 92, 246, 0.55)',
                    ],
                  }
            }
            transition={{
              duration: shouldReduceMotion ? 0 : 2.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <span>NITHISH</span>
        </a>

        <nav className="desktop-navigation" aria-label="Primary navigation">
          {renderLinks()}
        </nav>

        <motion.a
          className="resume-button desktop-resume"
          href={resumeHref}
          download="Nithish-Kumar-Bathuru-Resume.pdf"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.035, y: -1 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
        >
          <Download size={16} aria-hidden="true" />
          <span>Download Resume</span>
        </motion.a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isMobileMenuOpen ? 'close' : 'open'}
              className="menu-icon"
              initial={shouldReduceMotion ? false : { opacity: 0, rotate: -45, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, rotate: 45, scale: 0.8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
            >
              {isMobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="mobile-navigation-panel"
            id="mobile-navigation"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: 'easeOut' }}
          >
            <nav className="mobile-navigation" aria-label="Mobile navigation">
              {renderLinks(true)}
            </nav>
            <motion.a
              className="resume-button mobile-resume"
              href={resumeHref}
              download="Nithish-Kumar-Bathuru-Resume.pdf"
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar
