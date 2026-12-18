import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Code2,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Network,
  Sparkles,
} from 'lucide-react'
import './Hero.css'

const phrases = [
  'AI & ML Enthusiast',
  'Python Developer',
  'Data Analytics Learner',
  'Future Software Engineer',
]

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/nithish-003', Icon: Code2 },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/bathuru-nithish-kumar-ab1817394/',
    Icon: Network,
  },
  { label: 'Email', href: 'mailto:b.nithishkumar211@gmail.com', Icon: Mail },
]

const particles = [
  { left: '7%', top: '22%', delay: '0s' },
  { left: '15%', top: '76%', delay: '1.2s' },
  { left: '34%', top: '12%', delay: '2.1s' },
  { left: '58%', top: '83%', delay: '0.8s' },
  { left: '71%', top: '16%', delay: '1.7s' },
  { left: '91%', top: '35%', delay: '2.6s' },
  { left: '83%', top: '77%', delay: '0.4s' },
  { left: '45%', top: '91%', delay: '1.4s' },
  { left: '27%', top: '49%', delay: '2.3s' },
]

// Set this to '/images/profile.png' after adding the photo to public/images.
const profileImagePath = null

function Hero({ resumeHref }) {
  const shouldReduceMotion = useReducedMotion()
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [characterCount, setCharacterCount] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (shouldReduceMotion) {
      return undefined
    }

    const phrase = phrases[phraseIndex]
    let timeout

    if (!isDeleting && characterCount === phrase.length) {
      timeout = window.setTimeout(() => setIsDeleting(true), 1400)
    } else if (isDeleting && characterCount === 0) {
      timeout = window.setTimeout(() => {
        setIsDeleting(false)
        setPhraseIndex((index) => (index + 1) % phrases.length)
      }, 0)
    } else {
      timeout = window.setTimeout(
        () => setCharacterCount((count) => count + (isDeleting ? -1 : 1)),
        isDeleting ? 32 : 72,
      )
    }

    return () => window.clearTimeout(timeout)
  }, [characterCount, isDeleting, phraseIndex, shouldReduceMotion])

  const visiblePhrase = shouldReduceMotion
    ? phrases[0]
    : phrases[phraseIndex].slice(0, characterCount)

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-heading">
      <div className="hero-atmosphere" aria-hidden="true">
        <motion.span
          className="hero-glow hero-glow--purple"
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [1, 1.12, 1], opacity: [0.26, 0.42, 0.26] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="hero-glow hero-glow--blue"
          animate={
            shouldReduceMotion
              ? undefined
              : { scale: [1.08, 0.94, 1.08], opacity: [0.18, 0.34, 0.18] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        {particles.map((particle, index) => (
          <span
            className="hero-particle"
            key={index}
            style={{
              left: particle.left,
              top: particle.top,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>

      <div className="hero-container">
        <motion.div
          className="hero-copy"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-greeting">
            <Sparkles size={15} aria-hidden="true" />
            <span>HELLO, I'M</span>
          </div>

          <h1 className="hero-heading" id="hero-heading">
            Nithish Kumar Bathuru
          </h1>

          <p className="hero-profession">AI &amp; MACHINE LEARNING ENGINEERING STUDENT</p>

          <p className="hero-typing-line">
            <span className="typing-prefix">Curious about</span>
            <span className="typing-value">{visiblePhrase}</span>
            {!shouldReduceMotion && <span className="typing-cursor" aria-hidden="true" />}
          </p>

          <p className="hero-introduction">
            I'm an Artificial Intelligence and Machine Learning engineering student passionate
            about building intelligent applications, solving real-world problems and exploring
            emerging technologies.
          </p>

          <div className="hero-actions">
            <motion.a
              className="hero-button hero-button--primary"
              href="#projects"
              whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.025 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.18 }}
            >
              <span>Explore My Work</span>
              <ArrowRight size={17} aria-hidden="true" />
            </motion.a>
            <motion.a
              className="hero-button hero-button--secondary"
              href={resumeHref}
              download="Nithish-Kumar-Bathuru-Resume.pdf"
              whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.025 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.18 }}
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </motion.a>
          </div>

          <div className="hero-socials" aria-label="Social links">
            {socialLinks.map(({ label, href, Icon }) => {
              const isExternal = href.startsWith('https://')

              return (
                <a
                  className="hero-social-link"
                  href={href}
                  key={label}
                  aria-label={label}
                  title={label}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              )
            })}
          </div>

          <div className="hero-details">
            <span>
              <GraduationCap size={15} aria-hidden="true" />
              B.Tech AI &amp; ML · Geethanjali Institute of Science and Technology
            </span>
            <span>
              <MapPin size={15} aria-hidden="true" />
              Nellore, Andhra Pradesh, India
            </span>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          role="img"
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92, x: 18 }}
          animate={
            shouldReduceMotion
              ? { opacity: 1, scale: 1, x: 0 }
              : { opacity: 1, scale: 1, x: 0, y: [0, -9, 0] }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0.45, delay: 0.15 }
              : {
                  opacity: { duration: 0.7, delay: 0.2 },
                  scale: { duration: 0.7, delay: 0.2 },
                  x: { duration: 0.7, delay: 0.2 },
                  y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                }
          }
          aria-label="Decorative AI and machine learning profile illustration"
        >
          <motion.div
            className="hero-orbit hero-orbit--outer"
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 44, repeat: Infinity, ease: 'linear' }}
          >
            <span className="orbit-node orbit-node--top" />
            <span className="orbit-node orbit-node--side" />
          </motion.div>
          <motion.div
            className="hero-orbit hero-orbit--inner"
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 58, repeat: Infinity, ease: 'linear' }}
          >
            <span className="orbit-node orbit-node--inner" />
          </motion.div>

          <div className="profile-halo" aria-hidden="true" />
          <div className="profile-frame">
            <div className="profile-portrait">
              {profileImagePath ? (
                <img
                  className="profile-image"
                  src={profileImagePath}
                  alt="Nithish Kumar Bathuru"
                />
              ) : (
                <div className="profile-placeholder">
                  <div className="placeholder-grid" aria-hidden="true" />
                  <motion.div
                    className="placeholder-monogram"
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { boxShadow: ['0 0 32px #8959f455', '0 0 56px #4285ff66', '0 0 32px #8959f455'] }
                    }
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <span>NKB</span>
                    <i />
                  </motion.div>
                  <div className="placeholder-caption">
                    <Code2 size={15} aria-hidden="true" />
                    <span>AI / ML STUDENT</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <motion.div
            className="visual-chip visual-chip--python"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
          >
            <span className="chip-icon chip-icon--purple">
              <Code2 size={16} aria-hidden="true" />
            </span>
            <span>
              <strong>Python</strong>
              <small>Development</small>
            </span>
          </motion.div>

          <motion.div
            className="visual-chip visual-chip--ai"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.95 }}
          >
            <span className="chip-icon chip-icon--blue">
              <Sparkles size={16} aria-hidden="true" />
            </span>
            <span>
              <strong>AI + ML</strong>
              <small>Learning every day</small>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
