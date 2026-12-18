import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  BookOpen,
  Briefcase,
  CalendarDays,
  ChevronDown,
  GraduationCap,
  MapPin,
  Monitor,
  School,
  Sparkles,
} from 'lucide-react'
import {
  educationTimeline,
  experienceTabs,
  internshipTimeline,
} from '../data/experience.js'
import './Experience.css'

const timelineIcons = {
  graduation: GraduationCap,
  school: School,
  automation: Briefcase,
  ai: Sparkles,
}

function TimelineCard({ item, index, isExpanded, onToggle, shouldReduceMotion }) {
  const ItemIcon = timelineIcons[item.icon]

  return (
    <motion.article
      className="experience-card"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.45,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -3 }}
    >
      <div className="experience-card-heading">
        <span className="experience-card-icon" aria-hidden="true">
          <ItemIcon size={20} strokeWidth={1.8} />
        </span>
        <div className="experience-card-title">
          <div className="experience-card-badges">
            <span className={`experience-status experience-status--${item.statusTone}`}>
              {item.status}
            </span>
            <span className="experience-period">{item.period}</span>
          </div>
          <h3>{item.title}</h3>
          {item.subtitle && <p className="experience-card-subtitle">{item.subtitle}</p>}
        </div>
      </div>

      <div className="experience-card-organization">
        <BookOpen size={16} aria-hidden="true" />
        <span>{item.organization}</span>
      </div>

      <p className="experience-card-description">{item.description}</p>

      <div className="experience-card-location">
        {item.location === 'Virtual' ? (
          <Monitor size={15} aria-hidden="true" />
        ) : (
          <MapPin size={15} aria-hidden="true" />
        )}
        <span>{item.location}</span>
        {item.location === 'Virtual' && (
          <span className="experience-location-separator" aria-hidden="true">
            ·
          </span>
        )}
        {item.location === 'Virtual' && (
          <span className="experience-virtual-label">Remote program</span>
        )}
      </div>

      <button
        className="experience-expand-button"
        type="button"
        aria-expanded={isExpanded}
        aria-controls={`experience-details-${item.id}`}
        onClick={onToggle}
      >
        {isExpanded ? 'Hide details' : 'View details'}
        <motion.span
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
          aria-hidden="true"
        >
          <ChevronDown size={16} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            className="experience-details"
            id={`experience-details-${item.id}`}
            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.24, ease: 'easeOut' }}
          >
            <dl>
              {item.details.map(({ label, value }) => (
                <div className="experience-detail-row" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  )
}

function Experience() {
  const [activeTab, setActiveTab] = useState('education')
  const [expandedItem, setExpandedItem] = useState(null)
  const tabRefs = useRef([])
  const shouldReduceMotion = useReducedMotion()
  const activeItems = activeTab === 'education' ? educationTimeline : internshipTimeline

  const handleTabKeyDown = (event, currentIndex) => {
    let nextIndex

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % experienceTabs.length
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + experienceTabs.length) % experienceTabs.length
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = experienceTabs.length - 1
    } else {
      return
    }

    event.preventDefault()
    const nextTab = experienceTabs[nextIndex]
    setActiveTab(nextTab.id)
    setExpandedItem(null)
    tabRefs.current[nextIndex]?.focus()
  }

  const selectTab = (tabId) => {
    setActiveTab(tabId)
    setExpandedItem(null)
  }

  return (
    <section
      className="experience-section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="experience-atmosphere" aria-hidden="true">
        <span className="experience-glow experience-glow--purple" />
        <span className="experience-glow experience-glow--blue" />
      </div>

      <div className="experience-container">
        <motion.header
          className="experience-heading"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="experience-eyebrow">MY JOURNEY</p>
          <h2 id="experience-title">Education &amp; Experience</h2>
          <p className="experience-description">
            My academic journey, internships and continuous learning experiences that are
            helping me grow as a technology professional.
          </p>
        </motion.header>

        <div className="experience-tabs-wrap">
          <div
            className="experience-tabs"
            role="tablist"
            aria-label="Education and experience timeline"
            onKeyDown={(event) => {
              const currentIndex = experienceTabs.findIndex(
                ({ id }) => id === activeTab,
              )
              handleTabKeyDown(event, currentIndex)
            }}
          >
            {experienceTabs.map(({ id, label }, index) => (
              <button
                className={`experience-tab${activeTab === id ? ' is-active' : ''}`}
                id={`experience-tab-${id}`}
                key={id}
                ref={(element) => {
                  tabRefs.current[index] = element
                }}
                type="button"
                role="tab"
                aria-selected={activeTab === id}
                aria-controls="experience-tabpanel"
                tabIndex={activeTab === id ? 0 : -1}
                onClick={() => selectTab(id)}
              >
                {id === 'education' ? (
                  <GraduationCap size={17} aria-hidden="true" />
                ) : (
                  <Briefcase size={16} aria-hidden="true" />
                )}
                {label}
                {activeTab === id && (
                  <motion.span
                    className="experience-tab-indicator"
                    layoutId="experience-active-tab"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        <div
          className="experience-tabpanel"
          id="experience-tabpanel"
          role="tabpanel"
          aria-labelledby={`experience-tab-${activeTab}`}
          tabIndex={0}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="experience-timeline"
              key={activeTab}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
            >
              {activeItems.map((item, index) => (
                <div className="experience-timeline-item" key={item.id}>
                  <motion.span
                    className="experience-timeline-node"
                    aria-hidden="true"
                    initial={shouldReduceMotion ? false : { scale: 0.6, opacity: 0 }}
                    whileInView={shouldReduceMotion ? undefined : { scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{
                      duration: 0.28,
                      delay: shouldReduceMotion ? 0 : index * 0.08,
                    }}
                  >
                    <span />
                  </motion.span>
                  <TimelineCard
                    item={item}
                    index={index}
                    isExpanded={expandedItem === item.id}
                    onToggle={() =>
                      setExpandedItem((current) => (current === item.id ? null : item.id))
                    }
                    shouldReduceMotion={shouldReduceMotion}
                  />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="experience-date-note">
          <CalendarDays size={14} aria-hidden="true" />
          Internship status reflects the information provided; the second program is listed as enrolled, not as ongoing work.
        </p>
      </div>
    </section>
  )
}

export default Experience
