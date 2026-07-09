import { Link } from 'react-router-dom'
import { useJobs } from '../context/JobsContext.jsx'
import JobCard from '../components/JobCard.jsx'
import Reveal from '../components/Reveal.jsx'

export default function SavedJobs() {
  const { savedJobs } = useJobs()

  return (
    <div className="container section">
      <Reveal className="jobs-head">
        <span className="pill pill--soft">Your list</span>
        <h1 className="page-title">Saved jobs</h1>
        <p className="page-sub">
          <strong>{savedJobs.length}</strong>{' '}
          {savedJobs.length === 1 ? 'role' : 'roles'} saved for later
        </p>
      </Reveal>

      {savedJobs.length > 0 ? (
        <div className="job-grid">
          {savedJobs.map((job, i) => (
            <Reveal key={job.id} delay={i * 60}>
              <JobCard job={job} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="empty glass">
          <span className="empty__icon">♡</span>
          <h3>No saved jobs yet</h3>
          <p>Tap the heart on any job to save it here for later.</p>
          <Link to="/jobs" className="btn btn--primary">
            Browse jobs
          </Link>
        </div>
      )}
    </div>
  )
}
