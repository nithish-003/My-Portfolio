import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  BrainCircuit,
  ChartNoAxesCombined,
  Code2,
  PanelsTopLeft,
  Wrench,
} from 'lucide-react'
import { skillCategories, skillFilters } from '../data/skills.js'
import './Skills.css'

const categoryIcons = {
  code: Code2,
  web: PanelsTopLeft,
  ai: BrainCircuit,
  analytics: ChartNoAxesCombined,
  tools: Wrench,
}

function Skills() {
  const [activeFilter, setActiveFilter] = useState('all')
  const shouldReduceMotion = useReducedMotion()

  const visibleCategories =
    activeFilter === 'all'
      ? skillCategories
      : skillCategories.filter((category) => category.id === activeFilter)

  const visibleSkillCount = visibleCategories.reduce(
    (total, category) => total + category.skills.length,
    0,
  )

  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="skills-atmosphere" aria-hidden="true">
        <motion.span
          className="skills-glow skills-glow--purple"
          animate={shouldReduceMotion ? undefined : { opacity: [0.2, 0.34, 0.2], scale: [1, 1.08, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="skills-glow skills-glow--blue"
          animate={shouldReduceMotion ? undefined : { opacity: [0.14, 0.28, 0.14], scale: [1.06, 0.96, 1.06] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="skills-container">
        <motion.header
          className="skills-heading"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="skills-eyebrow">MY EXPERTISE</p>
          <h2 id="skills-title">Skills &amp; Technologies</h2>
          <p className="skills-description">
            Technologies and tools I&apos;m learning and using to build modern applications and
            solve real-world problems.
          </p>
        </motion.header>

        <div className="skills-filter-wrap">
          <div className="skills-filters" role="group" aria-label="Filter skill categories">
            {skillFilters.map(({ id, label }) => (
              <motion.button
                className={`skills-filter${activeFilter === id ? ' is-active' : ''}`}
                key={id}
                type="button"
                aria-pressed={activeFilter === id}
                onClick={() => setActiveFilter(id)}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.16 }}
              >
                {label}
                {activeFilter === id && (
                  <motion.span
                    className="skills-filter-glow"
                    layoutId="skills-active-filter"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>

        <p className="skills-result-count" aria-live="polite">
          Showing <strong>{visibleCategories.length}</strong>{' '}
          {visibleCategories.length === 1 ? 'category' : 'categories'} ·{' '}
          <strong>{visibleSkillCount}</strong> skills
        </p>

        <motion.div className="skills-grid" layout>
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleCategories.map((category, index) => {
              const CategoryIcon = categoryIcons[category.icon]

              return (
                <motion.article
                  className="skill-category-card"
                  key={category.id}
                  layout
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                  whileInView={
                    shouldReduceMotion
                      ? undefined
                      : { opacity: 1, y: 0, scale: 1 }
                  }
                  viewport={{ once: true, amount: 0.16 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.97 }}
                  transition={{
                    duration: 0.32,
                    delay: shouldReduceMotion ? 0 : index * 0.045,
                    layout: { duration: 0.28 },
                  }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                >
                  <div className="skill-card-top">
                    <span className={`skill-category-icon skill-category-icon--${category.icon}`}>
                      <CategoryIcon size={20} aria-hidden="true" />
                    </span>
                    <span className="skill-learning-status">{category.familiarity}</span>
                  </div>

                  <h3>{category.title}</h3>
                  <p className="skill-category-description">{category.description}</p>

                  <div className="skill-badges" aria-label={`${category.title} skills`}>
                    {category.skills.map(({ name, mark }) => (
                      <motion.span
                        className="skill-badge"
                        key={name}
                        whileHover={shouldReduceMotion ? undefined : { scale: 1.045, y: -2 }}
                        transition={{ duration: 0.15 }}
                      >
                        <span className="skill-badge-mark" aria-hidden="true">
                          {mark}
                        </span>
                        <span>{name}</span>
                      </motion.span>
                    ))}
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>

        <p className="skills-level-note">
          <span className="skills-level-dot" aria-hidden="true" />
          These represent areas I&apos;m learning and becoming familiar with — not proficiency ratings.
        </p>
      </div>
    </section>
  )
}

export default Skills
