import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Award,
  BrainCircuit,
  CalendarDays,
  ChartNoAxesCombined,
  Code2,
  Download,
  ExternalLink,
  FileText,
  X,
} from 'lucide-react'
import { certificateFilters, certifications } from '../data/certifications.js'
import './Certifications.css'

const certificateIcons = {
  programming: Code2,
  analytics: ChartNoAxesCombined,
  ai: BrainCircuit,
  professional: Award,
}

function CertificatePreview({ certificate }) {
  const CertificateIcon = certificateIcons[certificate.icon]
  const assetPath = certificate.assetPath
  const isPdf = assetPath?.split(/[?#]/)[0].toLowerCase().endsWith('.pdf')
  const isImage = /\.(png|jpe?g|webp|gif|svg)$/i.test(assetPath?.split(/[?#]/)[0] ?? '')

  return (
    <div className={`certificate-preview${assetPath ? ' certificate-preview--document' : ''}`}>
      {isPdf ? (
        <iframe
          className="certificate-preview-pdf"
          src={`${assetPath}#toolbar=0&navpanes=0&scrollbar=0`}
          title={`${certificate.name} certificate preview`}
          loading="lazy"
          tabIndex={-1}
          aria-hidden="true"
        />
      ) : isImage ? (
        <img
          className="certificate-preview-image"
          src={assetPath}
          alt={`${certificate.name} certificate`}
          loading="lazy"
        />
      ) : (
        <>
          <div className="certificate-preview-grid" aria-hidden="true" />
          <div className="certificate-preview-topline">
            <span className="certificate-preview-mark">
              <Award size={14} aria-hidden="true" />
              CERTIFICATE
            </span>
            <span className="certificate-preview-status">PREVIEW PENDING</span>
          </div>
          <div className="certificate-placeholder">
            <span className="certificate-placeholder-icon" aria-hidden="true">
              <CertificateIcon size={28} strokeWidth={1.6} />
            </span>
            <span>Certificate upload pending</span>
          </div>
          <div className="certificate-preview-bottom">
            <span>{certificate.organization}</span>
            <FileText size={15} aria-hidden="true" />
          </div>
        </>
      )}
    </div>
  )
}

function CertificateModal({ certificate, onClose, closeButtonRef, shouldReduceMotion }) {
  const [assetFailed, setAssetFailed] = useState(false)
  const assetPath = certificate.assetPath
  const isPdf = assetPath?.split(/[?#]/)[0].toLowerCase().endsWith('.pdf')
  const isImage = /\.(png|jpe?g|webp|gif|svg)$/i.test(assetPath?.split(/[?#]/)[0] ?? '')

  return (
    <motion.div
      className="certificate-modal-backdrop"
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
        className="certificate-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-modal-title"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="certificate-modal-header">
          <div>
            <p className="certificate-modal-eyebrow">CERTIFICATE PREVIEW</p>
            <h2 id="certificate-modal-title">{certificate.name}</h2>
          </div>
          <button
            className="certificate-modal-close"
            ref={closeButtonRef}
            type="button"
            aria-label="Close certificate preview"
            onClick={onClose}
          >
            <X size={19} aria-hidden="true" />
          </button>
        </div>

        <div className="certificate-modal-content">
          {assetPath && !assetFailed ? (
            isPdf ? (
              <iframe
                className="certificate-pdf-frame"
                src={assetPath}
                title={`${certificate.name} PDF certificate`}
                onError={() => setAssetFailed(true)}
              />
            ) : isImage ? (
              <img
                className="certificate-image-preview"
                src={assetPath}
                alt={`${certificate.name} certificate`}
                onError={() => setAssetFailed(true)}
              />
            ) : (
              <div className="certificate-pending">
                <FileText size={38} aria-hidden="true" />
                <h3>Unsupported certificate format</h3>
                <p>Use a PDF or image file for the certificate preview.</p>
              </div>
            )
          ) : (
            <div className="certificate-pending">
              <span className="certificate-pending-icon">
                <FileText size={30} aria-hidden="true" />
              </span>
              <h3>Certificate upload pending</h3>
              <p>
                Add the actual certificate file as{' '}
                <code>{certificate.suggestedFileName}</code> in{' '}
                <code>public/certificates/</code>, then set its path in{' '}
                <code>src/data/certifications.js</code>.
              </p>
            </div>
          )}
        </div>

        <div className="certificate-modal-footer">
          <span>{certificate.organization}</span>
          {certificate.credentialUrl ? (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Verify credential <ExternalLink size={14} aria-hidden="true" />
            </a>
          ) : (
            <span className="certificate-no-credential">Credential link not provided</span>
          )}
          {assetPath && (
            <a href={assetPath} target="_blank" rel="noopener noreferrer">
              Open file <ExternalLink size={14} aria-hidden="true" />
            </a>
          )}
        </div>
      </motion.section>
    </motion.div>
  )
}

function CertificationCard({
  certificate,
  index,
  onOpen,
  shouldReduceMotion,
}) {
  const CertificateIcon = certificateIcons[certificate.icon]

  return (
    <motion.article
      className="certificate-card"
      layout
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
      whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.97 }}
      transition={{
        duration: 0.32,
        delay: shouldReduceMotion ? 0 : index * 0.045,
        layout: { duration: 0.28 },
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
    >
      <CertificatePreview
        certificate={certificate}
      />

      <div className="certificate-card-content">
        <div className="certificate-card-meta">
          <span className="certificate-category">
            <CertificateIcon size={14} aria-hidden="true" />
            {certificate.category}
          </span>
          <span className="certificate-platform">{certificate.platform}</span>
        </div>

        <h3>{certificate.name}</h3>
        <p className="certificate-organization">{certificate.organization}</p>

        <div className="certificate-facts">
          <p>
            <CalendarDays size={14} aria-hidden="true" />
            <span>
              {certificate.date
                ? `${certificate.dateLabel}: ${certificate.date}`
                : 'Date not provided'}
            </span>
          </p>
          {certificate.metadata.map(({ label, value }) => (
            <span className="certificate-fact-badge" key={label}>
              {label}: {value}
            </span>
          ))}
        </div>

        {certificate.topics.length > 0 && (
          <div className="certificate-topics" aria-label="Topics covered">
            {certificate.topics.map((topic) => (
              <span className="certificate-topic" key={topic}>
                {topic}
              </span>
            ))}
          </div>
        )}

        <div className="certificate-card-footer">
          <button
            className="certificate-view-button"
            type="button"
            onClick={(event) => onOpen(certificate, event)}
          >
            View Certificate
            <ExternalLink size={15} aria-hidden="true" />
          </button>
          {certificate.assetPath ? (
            <a
              className="certificate-download-button"
              href={certificate.assetPath}
              download={certificate.downloadFileName}
              aria-label={`Download ${certificate.name}`}
            >
              <Download size={15} aria-hidden="true" />
              Download Certificate
            </a>
          ) : !certificate.credentialUrl ? (
            <span className="certificate-card-note">Preview pending</span>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}

function Certifications() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedCertificate, setSelectedCertificate] = useState(null)
  const triggerRef = useRef(null)
  const closeButtonRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const visibleCertificates =
    activeFilter === 'all'
      ? certifications
      : certifications.filter((certificate) => certificate.filters.includes(activeFilter))

  useEffect(() => {
    if (!selectedCertificate) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedCertificate(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      triggerRef.current?.focus()
    }
  }, [selectedCertificate])

  const openCertificate = (certificate, event) => {
    triggerRef.current = event.currentTarget
    setSelectedCertificate(certificate)
  }

  return (
    <section
      className="certifications-section"
      id="certifications"
      aria-labelledby="certifications-title"
    >
      <div className="certifications-atmosphere" aria-hidden="true">
        <motion.span
          className="certifications-glow certifications-glow--purple"
          animate={
            shouldReduceMotion
              ? undefined
              : { opacity: [0.18, 0.28, 0.18], scale: [1, 1.06, 1] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="certifications-glow certifications-glow--blue"
          animate={
            shouldReduceMotion
              ? undefined
              : { opacity: [0.12, 0.24, 0.12], scale: [1.04, 0.96, 1.04] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="certifications-container">
        <motion.header
          className="certifications-heading"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="certifications-eyebrow">MY ACHIEVEMENTS</p>
          <h2 id="certifications-title">Certifications &amp; Professional Learning</h2>
          <p className="certifications-description">
            Every certification represents a step forward in my journey of continuous
            learning, technical development and professional growth.
          </p>
        </motion.header>

        <div className="certifications-filter-wrap">
          <div className="certifications-filters" role="group" aria-label="Filter certificates">
            {certificateFilters.map(({ id, label }) => (
              <motion.button
                className={`certifications-filter${activeFilter === id ? ' is-active' : ''}`}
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
                    className="certifications-filter-glow"
                    layoutId="certifications-active-filter"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
              </motion.button>
            ))}
          </div>
        </div>

        <p className="certifications-count" aria-live="polite">
          Showing <strong>{visibleCertificates.length}</strong>{' '}
          {visibleCertificates.length === 1 ? 'certificate' : 'certificates'}
        </p>

        <motion.div className="certifications-grid" layout>
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleCertificates.map((certificate, index) => (
              <CertificationCard
                certificate={certificate}
                index={index}
                key={certificate.id}
                onOpen={openCertificate}
                shouldReduceMotion={shouldReduceMotion}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedCertificate && (
          <CertificateModal
            key={selectedCertificate.id}
            certificate={selectedCertificate}
            onClose={() => setSelectedCertificate(null)}
            closeButtonRef={closeButtonRef}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

export default Certifications
