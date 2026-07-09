import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useJobs } from '../context/JobsContext.jsx'

export default function ApplyModal({ job, onClose }) {
  const { addApplication } = useJobs()
  const [form, setForm] = useState({ name: '', email: '', resumeLink: '', note: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name'
    if (!form.email.trim()) next.email = 'Please enter your email'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = (e) => {
    e.preventDefault()
    if (!validate()) return
    addApplication(job.id, form)
    setSubmitted(true)
  }

  return createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {submitted ? (
          <div className="modal__success">
            <span className="modal__success-icon">✓</span>
            <h3>Application sent!</h3>
            <p>
              Your application for <strong>{job.title}</strong> at {job.company} has been
              submitted. This is a demo board, so nothing is emailed — but it's saved right
              here in your browser.
            </p>
            <button className="btn btn--primary btn--block" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <>
            <h3 className="modal__title">Apply to {job.title}</h3>
            <p className="modal__subtitle">{job.company} · {job.location}</p>

            <form className="apply-form" onSubmit={submit} noValidate>
              <div className="form-field">
                <label htmlFor="apply-name">Full name</label>
                <input
                  id="apply-name"
                  type="text"
                  value={form.name}
                  onChange={update('name')}
                  placeholder="Jaya Sharma"
                />
                {errors.name && <span className="form-field__error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="apply-email">Email</label>
                <input
                  id="apply-email"
                  type="email"
                  value={form.email}
                  onChange={update('email')}
                  placeholder="you@example.com"
                />
                {errors.email && <span className="form-field__error">{errors.email}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="apply-resume">Resume link (optional)</label>
                <input
                  id="apply-resume"
                  type="text"
                  value={form.resumeLink}
                  onChange={update('resumeLink')}
                  placeholder="Link to your resume or portfolio"
                />
              </div>

              <div className="form-field">
                <label htmlFor="apply-note">Cover note (optional)</label>
                <textarea
                  id="apply-note"
                  rows={4}
                  value={form.note}
                  onChange={update('note')}
                  placeholder="Why you're a great fit for this role…"
                />
              </div>

              <button type="submit" className="btn btn--primary btn--block">
                Submit application
              </button>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  )
}
