import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Code2,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react'
import './About.css'

const informationCards = [
  {
    title: 'Education',
    value: 'B.Tech – AIML',
    detail: 'Geethanjali Institute of Science and Technology',
    Icon: GraduationCap,
  },
  { title: 'Location', value: 'Nellore, India', Icon: MapPin },
  { title: 'Primary Skill', value: 'Python', Icon: Code2 },
  { title: 'Career Focus', value: 'AI & Machine Learning', Icon: Sparkles },
]

const learningTopics = ['Python', 'HTML', 'CSS', 'React', 'Artificial Intelligence', 'Machine Learning']

const highlights = [
  'B.Tech student in Artificial Intelligence & Machine Learning',
  'Building practical applications while learning new technologies',
  'Focused on problem-solving and real-world AI applications',
]

const cardContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
}

function About() {
  const shouldReduceMotion = useReducedMotion()
  const revealProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      }

  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-background" aria-hidden="true">
        <span className="about-glow about-glow--purple" />
        <span className="about-glow about-glow--blue" />
      </div>

      <div className="about-container">
        <motion.div className="about-art-column" {...revealProps}>
          <div
            className="about-artwork"
            role="img"
            aria-label="Abstract AI and technology illustration"
          >
            <motion.div
              className="about-art-orbit about-art-orbit--one"
              animate={
                shouldReduceMotion
                  ? undefined
                  : { rotate: 360 }
              }
              transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            >
              <span />
            </motion.div>
            <motion.div
              className="about-art-orbit about-art-orbit--two"
              animate={shouldReduceMotion ? undefined : { rotate: -360 }}
              transition={{ duration: 62, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            >
              <span />
            </motion.div>

            <motion.div
              className="about-illustration-card"
              animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="about-illustration-topline">
                <span className="about-live-dot" />
                <span>LEARNING IN PROGRESS</span>
              </div>
              <div className="about-illustration-core">
                <div className="about-core-grid" aria-hidden="true" />
                <span className="about-core-orbit about-core-orbit--a" aria-hidden="true" />
                <span className="about-core-orbit about-core-orbit--b" aria-hidden="true" />
                <div className="about-core-monogram">NKB</div>
                <div className="about-core-sparkle about-core-sparkle--one">
                  <Sparkles size={17} aria-hidden="true" />
                </div>
                <div className="about-core-sparkle about-core-sparkle--two">
                  <Code2 size={16} aria-hidden="true" />
                </div>
              </div>
              <div className="about-illustration-caption">
                <strong>Curiosity meets code</strong>
                <span>AI · ML · SOFTWARE</span>
              </div>
            </motion.div>

            <motion.div
              className="about-floating-note about-floating-note--top"
              animate={shouldReduceMotion ? undefined : { y: [0, -5, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="about-note-icon">
                <GraduationCap size={17} aria-hidden="true" />
              </span>
              <span>
                <strong>B.Tech</strong>
                <small>Artificial Intelligence</small>
              </span>
            </motion.div>

            <motion.div
              className="about-floating-note about-floating-note--bottom"
              animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="about-note-icon about-note-icon--blue">
                <Code2 size={17} aria-hidden="true" />
              </span>
              <span>
                <strong>Python</strong>
                <small>Primary skill</small>
              </span>
            </motion.div>
          </div>

          <div className="about-art-caption">
            <span className="about-caption-line" />
            <span>BUILDING A FOUNDATION FOR WHAT'S NEXT</span>
          </div>
        </motion.div>

        <div className="about-content">
          <motion.div className="about-intro" {...revealProps}>
            <p className="about-eyebrow">ABOUT ME</p>
            <h2 className="about-title" id="about-title">
              Passionate About Technology, Innovation &amp; Problem Solving
            </h2>
            <div className="about-copy">
              <p>
                Hello! I&apos;m Nithish Kumar Bathuru, an Artificial Intelligence and Machine Learning
                engineering student passionate about technology, programming and innovation.
              </p>
              <p>
                I enjoy learning new technologies, developing practical applications and exploring
                how Artificial Intelligence and Machine Learning can solve real-world problems.
              </p>
              <p>
                My current focus is improving my Python programming, problem-solving and software
                development skills while exploring AI, Machine Learning and Data Analytics.
              </p>
              <p>
                My goal is to become a skilled technology professional and contribute to innovative
                projects.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="about-info-grid"
            variants={cardContainerVariants}
            initial={shouldReduceMotion ? false : 'hidden'}
            whileInView={shouldReduceMotion ? undefined : 'visible'}
            viewport={{ once: true, amount: 0.25 }}
          >
            {informationCards.map(({ title, value, detail, Icon }) => (
              <motion.article
                className="about-info-card"
                key={title}
                variants={cardVariants}
                whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.015 }}
                transition={{ duration: 0.2 }}
              >
                <span className="about-info-icon">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="about-info-copy">
                  <span className="about-info-title">{title}</span>
                  <strong>{value}</strong>
                  {detail && <small className="about-info-detail">{detail}</small>}
                </span>
              </motion.article>
            ))}
          </motion.div>

          <motion.div className="about-highlights" {...revealProps}>
            <h3>Academic &amp; Professional Highlights</h3>
            <ul>
              {highlights.map((highlight) => (
                <li key={highlight}>
                  <span className="highlight-marker" aria-hidden="true" />
                  {highlight}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div className="about-learning" {...revealProps}>
            <div className="about-learning-heading">
              <span className="learning-indicator" aria-hidden="true" />
              <h3>Currently Learning</h3>
            </div>
            <div className="learning-badges">
              {learningTopics.map((topic) => (
                <span className="learning-badge" key={topic}>
                  {topic}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.a
            className="about-connect-button"
            href="#contact"
            {...(shouldReduceMotion
              ? {}
              : {
                  whileHover: { x: 4 },
                  whileTap: { scale: 0.98 },
                })}
          >
            <span>Let&apos;s Connect</span>
            <ArrowRight size={17} aria-hidden="true" />
          </motion.a>
        </div>
      </div>
    </section>
  )
}

export default About
