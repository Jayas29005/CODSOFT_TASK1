import { Link } from 'react-router-dom'
import { useJobs } from '../context/JobsContext.jsx'

export default function JobCard({ job }) {
  const { isSaved, toggleSave } = useJobs()
  const saved = isSaved(job.id)

  return (
    <Link to={`/jobs/${job.id}`} className="job-card" style={{ '--grad': job.gradient }}>
      <div className="job-card__glow" aria-hidden="true" />

      <div className="job-card__top">
        <span className="avatar" style={{ background: job.gradient }}>
          {job.initials}
        </span>
        <div className="job-card__top-right">
          {job.featured && <span className="badge badge--featured">Featured</span>}
          <button
            type="button"
            className={`save-btn ${saved ? 'save-btn--active' : ''}`}
            aria-label={saved ? 'Remove from saved jobs' : 'Save job'}
            aria-pressed={saved}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              toggleSave(job.id)
            }}
          >
            {saved ? '♥' : '♡'}
          </button>
        </div>
      </div>

      <h3 className="job-card__title">{job.title}</h3>
      <p className="job-card__company">{job.company}</p>

      <p className="job-card__summary">{job.summary}</p>

      <div className="job-card__tags">
        {job.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="job-card__meta">
        <span>📍 {job.location}</span>
        <span>🕒 {job.type}</span>
      </div>

      <div className="job-card__footer">
        <span className="job-card__salary">{job.salary}</span>
        <span className="job-card__go">
          View role
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 12h14M13 6l6 6-6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </Link>
  )
}
