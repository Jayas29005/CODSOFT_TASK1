import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useJobs } from '../context/JobsContext.jsx'
import JobCard from '../components/JobCard.jsx'
import Reveal from '../components/Reveal.jsx'
import ApplyModal from '../components/ApplyModal.jsx'

export default function JobDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { jobs, isSaved, toggleSave } = useJobs()
  const [applying, setApplying] = useState(false)

  const job = jobs.find((j) => String(j.id) === String(id))

  if (!job) {
    return (
      <div className="container section">
        <div className="empty glass">
          <span className="empty__icon">🔍</span>
          <h2>Job not found</h2>
          <p>This role may have been filled or removed.</p>
          <Link to="/jobs" className="btn btn--primary">
            Back to all jobs
          </Link>
        </div>
      </div>
    )
  }

  const saved = isSaved(job.id)

  const related = jobs
    .filter((j) => j.category === job.category && j.id !== job.id)
    .slice(0, 3)

  return (
    <div className="container section detail-wrap">
      <button className="back-link" onClick={() => navigate(-1)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M19 12H5M11 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back
      </button>

      {/* Header banner */}
      <div className="detail-hero glass" style={{ '--grad': job.gradient }}>
        <div className="detail-hero__glow" aria-hidden="true" />
        <span className="avatar avatar--lg" style={{ background: job.gradient }}>
          {job.initials}
        </span>
        <div className="detail-hero__info">
          <div className="detail-hero__badges">
            {job.featured && <span className="badge badge--featured">Featured</span>}
            {job.isUserPosted && <span className="badge badge--new">New</span>}
            <span className="badge">{job.category}</span>
          </div>
          <h1>{job.title}</h1>
          <p className="detail-hero__company">
            {job.company} · {job.location}
          </p>
        </div>
      </div>

      <div className="detail">
        <div className="detail__main">
          <Reveal className="detail__section glass">
            <h2>About the role</h2>
            <p>{job.description}</p>
            <div className="detail__tags">
              {job.tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </Reveal>

          <Reveal className="detail__section glass" delay={80}>
            <h2>What you'll do</h2>
            <ul className="ticklist">
              {job.responsibilities.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="detail__section glass" delay={160}>
            <h2>What we're looking for</h2>
            <ul className="ticklist">
              {job.requirements.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Sticky apply card */}
        <aside className="detail__aside">
          <div className="apply-card glass">
            <div className="apply-card__salary">
              <span>Salary</span>
              <strong>{job.salary}</strong>
            </div>

            <ul className="overview">
              <li><span>💼 Type</span><strong>{job.type}</strong></li>
              <li><span>📍 Location</span><strong>{job.location}</strong></li>
              <li><span>🏷️ Category</span><strong>{job.category}</strong></li>
              <li><span>🕒 Posted</span><strong>{job.posted}</strong></li>
            </ul>

            <button className="btn btn--primary btn--block" onClick={() => setApplying(true)}>
              Apply now
            </button>
            <button
              className={`btn btn--outline btn--block ${saved ? 'btn--saved' : ''}`}
              onClick={() => toggleSave(job.id)}
            >
              {saved ? '♥ Saved' : '♡ Save job'}
            </button>
            <p className="apply-card__note">Usually responds within 3 days</p>
          </div>
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="section">
          <h2 className="section__title">Similar roles</h2>
          <div className="job-grid" style={{ marginTop: '1.5rem' }}>
            {related.map((j, i) => (
              <Reveal key={j.id} delay={i * 80}>
                <JobCard job={j} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {applying && <ApplyModal job={job} onClose={() => setApplying(false)} />}
    </div>
  )
}
