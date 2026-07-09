import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useJobs } from '../context/JobsContext.jsx'
import Reveal from '../components/Reveal.jsx'

const TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship']
const CATEGORIES = [
  'Engineering',
  'Design',
  'Marketing',
  'Data',
  'Support',
  'Product',
  'Sales',
  'Operations',
  'Finance',
]

const EMPTY = {
  title: '',
  company: '',
  location: '',
  type: 'Full-time',
  category: 'Engineering',
  salary: '',
  tags: '',
  summary: '',
  description: '',
  responsibilities: '',
  requirements: '',
}

export default function PostJob() {
  const { addJob } = useJobs()
  const navigate = useNavigate()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.title.trim()) next.title = 'Job title is required'
    if (!form.company.trim()) next.company = 'Company name is required'
    if (!form.summary.trim()) next.summary = 'Add a short one-line summary'
    if (!form.description.trim()) next.description = 'Add a role description'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const job = addJob(form)
    navigate(`/jobs/${job.id}`)
  }

  return (
    <div className="container section post-job">
      <Reveal className="jobs-head">
        <span className="pill pill--soft">For employers</span>
        <h1 className="page-title">Post a job</h1>
        <p className="page-sub">
          Fill in the details below — your listing appears instantly on Aurora.
        </p>
      </Reveal>

      <Reveal delay={80}>
        <form className="post-form glass" onSubmit={submit} noValidate>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="title">Job title *</label>
              <input
                id="title"
                type="text"
                value={form.title}
                onChange={update('title')}
                placeholder="Senior Frontend Engineer"
              />
              {errors.title && <span className="form-field__error">{errors.title}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="company">Company *</label>
              <input
                id="company"
                type="text"
                value={form.company}
                onChange={update('company')}
                placeholder="Your company name"
              />
              {errors.company && <span className="form-field__error">{errors.company}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                type="text"
                value={form.location}
                onChange={update('location')}
                placeholder="Remote, or a city"
              />
            </div>

            <div className="form-field">
              <label htmlFor="salary">Salary</label>
              <input
                id="salary"
                type="text"
                value={form.salary}
                onChange={update('salary')}
                placeholder="$100k – $130k"
              />
            </div>

            <div className="form-field">
              <label htmlFor="type">Job type</label>
              <select id="type" value={form.type} onChange={update('type')}>
                {TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="category">Category</label>
              <select id="category" value={form.category} onChange={update('category')}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="form-field form-field--full">
              <label htmlFor="tags">Tags (comma separated)</label>
              <input
                id="tags"
                type="text"
                value={form.tags}
                onChange={update('tags')}
                placeholder="React, TypeScript, GraphQL"
              />
            </div>

            <div className="form-field form-field--full">
              <label htmlFor="summary">Short summary *</label>
              <input
                id="summary"
                type="text"
                value={form.summary}
                onChange={update('summary')}
                placeholder="One sentence shown on the job card"
              />
              {errors.summary && <span className="form-field__error">{errors.summary}</span>}
            </div>

            <div className="form-field form-field--full">
              <label htmlFor="description">Role description *</label>
              <textarea
                id="description"
                rows={4}
                value={form.description}
                onChange={update('description')}
                placeholder="Describe the role, the team, and what makes it exciting"
              />
              {errors.description && <span className="form-field__error">{errors.description}</span>}
            </div>

            <div className="form-field form-field--full">
              <label htmlFor="responsibilities">Responsibilities (one per line)</label>
              <textarea
                id="responsibilities"
                rows={4}
                value={form.responsibilities}
                onChange={update('responsibilities')}
                placeholder={'Build and ship new features\nCollaborate with design and product'}
              />
            </div>

            <div className="form-field form-field--full">
              <label htmlFor="requirements">Requirements (one per line)</label>
              <textarea
                id="requirements"
                rows={4}
                value={form.requirements}
                onChange={update('requirements')}
                placeholder={'3+ years of relevant experience\nStrong communication skills'}
              />
            </div>
          </div>

          <button type="submit" className="btn btn--primary btn--lg">
            Publish job
          </button>
          <p className="post-form__note">
            This is a demo board — your listing is stored in this browser only.
          </p>
        </form>
      </Reveal>
    </div>
  )
}
