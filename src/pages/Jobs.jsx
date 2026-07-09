import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useJobs } from '../context/JobsContext.jsx'
import JobCard from '../components/JobCard.jsx'
import Reveal from '../components/Reveal.jsx'

export default function Jobs() {
  const { jobs } = useJobs()
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [location, setLocation] = useState('All')
  const [type, setType] = useState('All')
  const [category, setCategory] = useState('All')

  // keep the URL in sync with the search box
  useEffect(() => {
    const next = new URLSearchParams(params)
    if (query) next.set('q', query)
    else next.delete('q')
    setParams(next, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query])

  const locations = ['All', ...new Set(jobs.map((j) => j.location))]
  const types = ['All', ...new Set(jobs.map((j) => j.type))]
  const cats = ['All', ...new Set(jobs.map((j) => j.category))]

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return jobs.filter((job) => {
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.tags.some((t) => t.toLowerCase().includes(q))
      return (
        matchesQuery &&
        (location === 'All' || job.location === location) &&
        (type === 'All' || job.type === type) &&
        (category === 'All' || job.category === category)
      )
    })
  }, [jobs, query, location, type, category])

  const reset = () => {
    setQuery('')
    setLocation('All')
    setType('All')
    setCategory('All')
  }

  return (
    <div className="container section">
      <div className="jobs-head">
        <span className="pill pill--soft">Browse</span>
        <h1 className="page-title">All open roles</h1>
        <p className="page-sub">
          <strong>{filtered.length}</strong>{' '}
          {filtered.length === 1 ? 'role' : 'roles'} matching your filters
        </p>
      </div>

      {/* Filters */}
      <div className="filters glass">
        <div className="filters__search">
          <span>🔍</span>
          <input
            type="text"
            placeholder="Search title, company, or skill…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {cats.map((c) => (
            <option key={c} value={c}>
              {c === 'All' ? 'All categories' : c}
            </option>
          ))}
        </select>

        <select value={location} onChange={(e) => setLocation(e.target.value)}>
          {locations.map((l) => (
            <option key={l} value={l}>
              {l === 'All' ? 'All locations' : l}
            </option>
          ))}
        </select>

        <select value={type} onChange={(e) => setType(e.target.value)}>
          {types.map((t) => (
            <option key={t} value={t}>
              {t === 'All' ? 'All types' : t}
            </option>
          ))}
        </select>
      </div>

      {/* Results */}
      {filtered.length > 0 ? (
        <div className="job-grid">
          {filtered.map((job, i) => (
            <Reveal key={job.id} delay={i * 60}>
              <JobCard job={job} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="empty glass">
          <span className="empty__icon">🕵️</span>
          <h3>No roles match your search</h3>
          <p>Try broadening your filters or clearing them.</p>
          <button className="btn btn--primary" onClick={reset}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
