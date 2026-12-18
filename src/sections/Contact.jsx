import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  LoaderCircle,
  Mail,
  Network,
  Send,
} from 'lucide-react'
import './Contact.css'

const EMAIL_ADDRESS = 'b.nithishkumar211@gmail.com'
const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
}
const isEmailJsConfigured = Object.values(emailJsConfig).every(Boolean)

const contactLinks = [
  {
    label: 'Email',
    detail: EMAIL_ADDRESS,
    href: `mailto:${EMAIL_ADDRESS}`,
    Icon: Mail,
    external: false,
  },
  {
    label: 'GitHub',
    detail: 'github.com/nithish-003',
    href: 'https://github.com/nithish-003',
    Icon: Code2,
    external: true,
  },
  {
    label: 'LinkedIn',
    detail: 'linkedin.com/in/bathuru-nithish-kumar-ab1817394',
    href: 'https://www.linkedin.com/in/bathuru-nithish-kumar-ab1817394/',
    Icon: Network,
    external: true,
  },
]

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Contact() {
  const [form, setForm] = useState(initialForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [mailtoHref, setMailtoHref] = useState('')
  const shouldReduceMotion = useReducedMotion()

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    if (feedback) {
      setFeedback(null)
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const submittedForm = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    }

    if (
      !submittedForm.name ||
      !submittedForm.email ||
      !submittedForm.subject ||
      !submittedForm.message
    ) {
      setFeedback({ type: 'error', text: 'Please complete every field before continuing.' })
      return
    }

    if (!emailPattern.test(submittedForm.email)) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' })
      return
    }

    if (!isEmailJsConfigured) {
      const body = [
        `Name: ${submittedForm.name}`,
        `Email: ${submittedForm.email}`,
        '',
        submittedForm.message,
      ].join('\n')
      const draftHref = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
        submittedForm.subject,
      )}&body=${encodeURIComponent(body)}`

      setMailtoHref(draftHref)
      setFeedback({
        type: 'info',
        text: 'Your email app should open with the message details. Review and send it there; this form does not send automatically.',
      })
      window.location.href = draftHref
      return
    }

    setIsSubmitting(true)
    setFeedback(null)

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: emailJsConfig.serviceId,
          template_id: emailJsConfig.templateId,
          user_id: emailJsConfig.publicKey,
          template_params: {
            from_name: submittedForm.name,
            from_email: submittedForm.email,
            reply_to: submittedForm.email,
            subject: submittedForm.subject,
            message: submittedForm.message,
          },
        }),
      })

      if (!response.ok) {
        setFeedback({
          type: 'error',
          text: 'The email service could not send your message. Please try again or email me directly.',
        })
        return
      }

      setForm(initialForm)
      setFeedback({
        type: 'success',
        text: 'Thanks for reaching out. Your message was sent successfully.',
      })
    } catch {
      setFeedback({
        type: 'error',
        text: 'Could not reach the email service. Please try again or email me directly.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-atmosphere" aria-hidden="true">
        <motion.span
          className="contact-glow contact-glow--purple"
          animate={
            shouldReduceMotion
              ? undefined
              : { opacity: [0.18, 0.3, 0.18], scale: [1, 1.06, 1] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.span
          className="contact-glow contact-glow--blue"
          animate={
            shouldReduceMotion
              ? undefined
              : { opacity: [0.12, 0.23, 0.12], scale: [1.04, 0.96, 1.04] }
          }
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="contact-container">
        <motion.header
          className="contact-heading"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="contact-eyebrow">GET IN TOUCH</p>
          <h2 id="contact-title">Let&apos;s Connect</h2>
          <p className="contact-heading-description">
            I&apos;m always interested in learning, collaborating, and exploring opportunities in
            Software Development and AI &amp; Machine Learning.
          </p>
        </motion.header>

        <div className="contact-layout">
          <motion.div
            className="contact-information"
            initial={shouldReduceMotion ? false : { opacity: 0, x: -18 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.08 }}
          >
            <div className="contact-availability">
              <span className="contact-availability-dot" aria-hidden="true" />
              Available for Opportunities
            </div>
            <p className="contact-intro-name">Nithish Kumar Bathuru</p>

            <div className="contact-link-list">
              {contactLinks.map(({ label, detail, href, Icon, external }, index) => (
                <motion.a
                  className="contact-link-card"
                  href={href}
                  key={label}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  whileHover={shouldReduceMotion ? undefined : { y: -3, x: 3 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                  transition={{ duration: 0.18, delay: shouldReduceMotion ? 0 : index * 0.025 }}
                >
                  <span className="contact-link-icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="contact-link-copy">
                    <span>{label}</span>
                    <strong>{detail}</strong>
                  </span>
                  <ArrowUpRight className="contact-link-arrow" size={17} aria-hidden="true" />
                </motion.a>
              ))}
            </div>

            <div className="contact-note">
              <span className="contact-note-line" aria-hidden="true" />
              <p>
                I&apos;m happy to connect about thoughtful projects, learning opportunities, and
                collaboration.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-card"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 18 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.14 }}
          >
            <div className="contact-form-heading">
              <span className="contact-form-icon">
                <Send size={18} aria-hidden="true" />
              </span>
              <div>
                <h3>Send a Message</h3>
                <p>I&apos;ll be glad to hear from you.</p>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    autoComplete="name"
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Your name"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    autoComplete="email"
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={updateField}
                    placeholder="you@example.com"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={updateField}
                  placeholder="What would you like to discuss?"
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={updateField}
                  placeholder="Write your message here..."
                  required
                  disabled={isSubmitting}
                />
              </div>

              {feedback && (
                <div
                  className={`contact-feedback contact-feedback--${feedback.type}`}
                  role={feedback.type === 'error' ? 'alert' : 'status'}
                  aria-live={feedback.type === 'error' ? 'assertive' : 'polite'}
                >
                  {feedback.type === 'error' ? (
                    <AlertCircle size={17} aria-hidden="true" />
                  ) : feedback.type === 'success' ? (
                    <CheckCircle2 size={17} aria-hidden="true" />
                  ) : (
                    <Mail size={17} aria-hidden="true" />
                  )}
                  <span>{feedback.text}</span>
                  {mailtoHref && feedback.type === 'info' && (
                    <a href={mailtoHref}>Open email draft</a>
                  )}
                </div>
              )}

              <motion.button
                className="contact-submit-button"
                type="submit"
                disabled={isSubmitting}
                whileHover={shouldReduceMotion || isSubmitting ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion || isSubmitting ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.17 }}
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle className="contact-spinner" size={17} aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </>
                )}
              </motion.button>
              {!isEmailJsConfigured && (
                <p className="contact-form-disclaimer">
                  Email service is not configured. Submitting opens your email app; you will need
                  to send the message from there.
                </p>
              )}
            </form>
          </motion.div>
        </div>

        <footer className="contact-footer">
          <span>© Nithish Kumar Bathuru</span>
          <a className="contact-back-to-top" href="#home" aria-label="Back to top">
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </a>
        </footer>
      </div>
    </section>
  )
}

export default Contact
