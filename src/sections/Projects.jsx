import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowLeftRight,
  Bot,
  Clapperboard,
  Code2,
  Database,
  ExternalLink,
  GraduationCap,
  PanelsTopLeft,
  ShieldCheck,
  Utensils,
  X,
} from 'lucide-react'
import { projectFilters, projects } from '../data/projects.js'
import './Projects.css'

const projectIcons = {
  code: Bot,
  records: Database,
  web: PanelsTopLeft,
  video: Clapperboard,
  security: ShieldCheck,
  currency: ArrowLeftRight,
  'food-rescue': Utensils,
  students: GraduationCap,
}

function ProjectPreview({ project, index }) {
  const PreviewIcon = projectIcons[project.visual]

  return (
    <div className={`project-preview project-preview--${project.visual}`} aria-hidden="true">
      <div className="project-preview-grid" />
      <div className="project-preview-topline">
        <span className="preview-live-dot" />
        <span>ILLUSTRATIVE PREVIEW</span>
        <span className="preview-index">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="project-preview-art">
        <span className="preview-orbit preview-orbit--one" />
        <span className="preview-orbit preview-orbit--two" />
        <div className="preview-icon-tile">
          <PreviewIcon size={34} strokeWidth={1.6} />
        </div>
        <span className="preview-orbit-node preview-orbit-node--one" />
        <span className="preview-orbit-node preview-orbit-node--two" />
      </div>
      <div className="project-preview-footer">
        <span>{project.category}</span>
        <Code2 size={15} />
      </div>
    </div>
  )
}

function ProjectDetailsModal({ project, onClose, closeButtonRef, shouldReduceMotion }) {
  const problemStatement =
    project.problemStatement.trim() ||
    'Not provided yet. Add a verified problem statement in src/data/projects.js.'
  const hasFeatures = project.keyFeatures.length > 0

  return (
    <motion.div
      className="project-modal-backdrop"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <motion.section
        className="project-details-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-details-title"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 22, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.22,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="project-modal-heading">
          <div>
            <p className="project-modal-eyebrow">PROJECT DETAILS</p>
            <h2 id="project-details-title">{project.name}</h2>
          </div>
          <button
            className="project-modal-close"
            ref={closeButtonRef}
            type="button"
            aria-label="Close project details"
            onClick={onClose}
          >
            <X size={19} aria-hidden="true" />
          </button>
        </div>

        <div className="project-modal-status-row">
          {project.status && (
            <span className={`project-status project-status--${project.status.toLowerCase().replaceAll(' ', '-')}`}>
              {project.status}
            </span>
          )}
          <span className="project-category">{project.category}</span>
        </div>

        <div className="project-modal-body">
          <section className="project-detail-block">
            <h3>Project Overview</h3>
            <p>{project.description}</p>
          </section>

          <section className="project-detail-block">
            <h3>Problem Statement</h3>
            <p className={project.problemStatement ? '' : 'project-placeholder'}>
              {problemStatement}
            </p>
          </section>

          <section className="project-detail-block">
            <h3>Key Features</h3>
            {hasFeatures ? (
              <ul>
                {project.keyFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            ) : (
              <p className="project-placeholder">
                No verified feature details provided yet. Add implemented features in
                src/data/projects.js.
              </p>
            )}
          </section>

          <section className="project-detail-block">
            <h3>Technologies</h3>
            <div className="project-modal-technologies">
              {project.technologies.map((technology) => (
                <span className="project-tech-badge" key={technology}>
                  {technology}
                </span>
              ))}
            </div>
          </section>

          <section className="project-detail-block">
            <h3>Project Links</h3>
            <div className="project-modal-links">
              {project.repositoryUrl ? (
                <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                  Repository <ExternalLink size={14} aria-hidden="true" />
                </a>
              ) : (
                <span>Repository link not provided</span>
              )}
              {project.liveDemoUrl ? (
                <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">
                  Live demo <ExternalLink size={14} aria-hidden="true" />
                </a>
              ) : (
                <span>Live demo link not provided</span>
              )}
            </div>
          </section>
        </div>
      </motion.section>
    </motion.div>
  )
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const triggerRef = useRef(null)
  const closeButtonRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.filters.includes(activeFilter))

  useEffect(() => {
    if (!selectedProject) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      triggerRef.current?.focus()
    }
  }, [selectedProject])

  const openProjectDetails = (project, event) => {
    triggerRef.current = event.currentTarget
    setSelectedProject(project)
  }

  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="projects-atmosphere" aria-hidden="true">
        <span className="projects-glow projects-glow--purple" />
        <span className="projects-glow projects-glow--blue" />
      </div>

      <div className="projects-container">
        <motion.header
          className="projects-heading"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="projects-eyebrow">MY WORK</p>
          <h2 id="projects-title">Featured Projects</h2>
          <p className="projects-description">
            Explore my projects where I apply programming, AI, Machine Learning and modern
            technologies to solve practical problems.
          </p>
        </motion.header>

        <div className="projects-filter-wrap">
          <div className="projects-filters" role="group" aria-label="Filter projects">
            {projectFilters.map(({ id, label }) => (
              <motion.button
                className={`projects-filter${activeFilter === id ? ' is-active' : ''}`}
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
                    className="projects-filter-glow"
                    layoutId="projects-active-filter"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>

        <p className="projects-count" aria-live="polite">
          Showing <strong>{visibleProjects.length}</strong>{' '}
          {visibleProjects.length === 1 ? 'project' : 'projects'}
        </p>

        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleProjects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.id}
                layout
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.97 }}
                transition={{
                  duration: 0.32,
                  delay: shouldReduceMotion ? 0 : index * 0.045,
                  layout: { duration: 0.28 },
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              >
                <ProjectPreview project={project} index={projects.indexOf(project)} />

                <div className="project-card-content">
                  <div className="project-card-meta">
                    <span className="project-category">{project.category}</span>
                    {project.status && (
                      <span
                        className={`project-status project-status--${project.status.toLowerCase().replaceAll(' ', '-')}`}
                      >
                        {project.status}
                      </span>
                    )}
                  </div>
                  <h3>{project.name}</h3>
                  <p className="project-card-description">{project.description}</p>

                  <div className="project-tech-list" aria-label={`${project.name} technologies`}>
                    {project.technologies.map((technology) => (
                      <span className="project-tech-badge" key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    {project.repositoryUrl && (
                      <a
                        className="project-link-button"
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Repository <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                    {project.liveDemoUrl && (
                      <a
                        className="project-link-button"
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                    <button
                      className="project-details-button"
                      type="button"
                      aria-label={`View details for ${project.name}`}
                      onClick={(event) => openProjectDetails(project, event)}
                    >
                      View Details
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                  {!project.repositoryUrl && !project.liveDemoUrl && (
                    <p className="project-links-note">Repository and demo links not provided</p>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetailsModal
            key={selectedProject.id}
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            closeButtonRef={closeButtonRef}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

export default Projects
