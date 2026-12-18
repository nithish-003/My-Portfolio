import { motion, useReducedMotion } from 'framer-motion'
import { Download, ExternalLink, FileText } from 'lucide-react'
import './Resume.css'

function Resume({ resumeHref }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="resume-section" id="resume" aria-labelledby="resume-title">
      <div className="resume-container">
        <motion.div
          className="resume-card"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="resume-card-icon" aria-hidden="true">
            <FileText size={25} />
          </div>
          <p className="resume-eyebrow">MY EXPERIENCE &amp; QUALIFICATIONS</p>
          <h2 id="resume-title">Resume</h2>
          <p className="resume-description">
            Explore my experience, education, and skills, or download a copy for later.
          </p>
          <div className="resume-actions">
            <a
              className="resume-action resume-action--primary"
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={17} aria-hidden="true" />
              <span>View Resume</span>
            </a>
            <a
              className="resume-action resume-action--secondary"
              href={resumeHref}
              download="Nithish-Kumar-Bathuru-Resume.pdf"
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Resume
