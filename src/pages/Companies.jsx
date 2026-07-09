import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useJobs } from '../context/JobsContext.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Companies() {
  const { jobs } = useJobs()

  const companies = useMemo(() => {
    const map = new Map()
    for (const job of jobs) {
      if (!map.has(job.company)) {
        map.set(job.company, {
          name: job.company,
          initials: job.initials,
          gradient: job.gradient,
          roles: [],
          locations: new Set(),
          categories: new Set(),
        })
      }
      const entry = map.get(job.company)
      entry.roles.push(job)
      entry.locations.add(job.location)
      entry.categories.add(job.category)
    }
    return [...map.values()].sort((a, b) => b.roles.length - a.roles.length)
  }, [jobs])

  return (
    <div className="container section">
      <Reveal className="jobs-head">
        <span className="pill pill--soft">Companies</span>
        <h1 className="page-title">Teams hiring on Aurora</h1>
        <p className="page-sub">
          <strong>{companies.length}</strong> companies with <strong>{jobs.length}</strong> open roles
        </p>
      </Reveal>

      <div className="company-grid">
        {companies.map((c, i) => (
          <Reveal key={c.name} delay={i * 60}>
            <Link to={`/jobs?q=${encodeURIComponent(c.name)}`} className="company-card glass">
              <span className="avatar avatar--lg" style={{ background: c.gradient }}>
                {c.initials}
              </span>
              <h3>{c.name}</h3>
              <p className="company-card__roles">
                {c.roles.length} open {c.roles.length === 1 ? 'role' : 'roles'}
              </p>
              <div className="company-card__tags">
                {[...c.categories].slice(0, 3).map((cat) => (
                  <span key={cat} className="tag">{cat}</span>
                ))}
              </div>
              <p className="company-card__locations">
                📍 {[...c.locations].slice(0, 2).join(' · ')}
                {c.locations.size > 2 ? ' · +more' : ''}
              </p>
              <span className="job-card__go">
                View roles
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
