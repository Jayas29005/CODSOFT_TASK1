import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { categories } from '../data/jobs.js'
import { useJobs } from '../context/JobsContext.jsx'
import JobCard from '../components/JobCard.jsx'
import Reveal from '../components/Reveal.jsx'
import Marquee from '../components/Marquee.jsx'
import { useCountUp } from '../hooks/useCountUp.js'

const ROTATING = ['love', 'grow in', 'thrive in', 'own']

function Stat({ end, suffix, label }) {
  const [ref, value] = useCountUp(end)
  return (
    <div className="stat" ref={ref}>
      <strong>
        {value}
        {suffix}
      </strong>
      <span>{label}</span>
    </div>
  )
}

export default function Home() {
  const { jobs } = useJobs()
  const featured = jobs.filter((j) => j.featured)
  const navigate = useNavigate()
  const [term, setTerm] = useState('')
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setWordIndex((i) => (i + 1) % ROTATING.length), 2400)
    return () => clearInterval(id)
  }, [])

  const search = (e) => {
    e.preventDefault()
    navigate(term ? `/jobs?q=${encodeURIComponent(term)}` : '/jobs')
  }

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero__aurora" aria-hidden="true">
          <span className="blob blob--1" />
          <span className="blob blob--2" />
          <span className="blob blob--3" />
        </div>
        <div className="hero__grid" aria-hidden="true" />

        <div className="container hero__inner">
          <span className="pill">
            <span className="pill__dot" /> {jobs.length} fresh roles this week
          </span>

          <h1 className="hero__title">
            Find work you{' '}
            <span className="rotator">
              <span key={wordIndex} className="rotator__word">
                {ROTATING[wordIndex]}
              </span>
            </span>
            <br />
            with a board that feels{' '}
            <span className="gradient-text">alive</span>.
          </h1>

          <p className="hero__subtitle">
            Aurora connects ambitious people with teams doing great work.
            Search thousands of roles, explore beautiful listings, and apply in
            minutes.
          </p>

          <form className="searchbar" onSubmit={search}>
            <span className="searchbar__icon">🔍</span>
            <input
              type="text"
              placeholder="Search job title, company, or skill…"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
            <button type="submit" className="btn btn--primary">
              Search
            </button>
          </form>

          <div className="hero__stats">
            <Stat end={jobs.length} suffix="+" label="Open roles" />
            <Stat end={50} suffix="+" label="Companies" />
            <Stat end={12} suffix="k" label="Job seekers" />
            <Stat end={98} suffix="%" label="Happy hires" />
          </div>
        </div>
      </section>

      {/* ---------- LOGO MARQUEE ---------- */}
      <Reveal>
        <p className="marquee__label">Trusted by teams at</p>
        <Marquee />
      </Reveal>

      {/* ---------- CATEGORIES ---------- */}
      <section className="container section">
        <Reveal className="section__head">
          <h2 className="section__title">Explore by category</h2>
          <p className="section__sub">Jump straight to the field you love.</p>
        </Reveal>

        <div className="cat-grid">
          {categories.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 70}>
              <Link to="/jobs" className="cat-card">
                <span className="cat-card__icon">{cat.icon}</span>
                <span className="cat-card__name">{cat.name}</span>
                <span className="cat-card__count">{cat.count} open</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- FEATURED JOBS ---------- */}
      <section className="container section">
        <Reveal className="section__head section__head--row">
          <div>
            <h2 className="section__title">Featured roles</h2>
            <p className="section__sub">Hand-picked openings from top teams.</p>
          </div>
          <Link to="/jobs" className="btn btn--ghost">
            View all →
          </Link>
        </Reveal>

        <div className="job-grid">
          {featured.map((job, i) => (
            <Reveal key={job.id} delay={i * 90}>
              <JobCard job={job} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section className="container section">
        <Reveal className="section__head">
          <h2 className="section__title">How Aurora works</h2>
          <p className="section__sub">Three steps from search to signed offer.</p>
        </Reveal>

        <div className="steps">
          {[
            { n: '01', icon: '🔍', t: 'Search & filter', d: 'Narrow thousands of roles by keyword, location, and type in seconds.' },
            { n: '02', icon: '📄', t: 'Review the details', d: 'Read rich descriptions, responsibilities, and requirements at a glance.' },
            { n: '03', icon: '🚀', t: 'Apply & get hired', d: 'Send your application and hear back from teams that are excited to meet you.' },

          ].map((s, i) => (
            <Reveal key={s.n} delay={i * 110}>
              <div className="step">
                <span className="step__num">{s.n}</span>
                <span className="step__icon">{s.icon}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- CTA BAND ---------- */}
      <section className="container">
        <Reveal>
          <div className="cta" id="post">
            <div className="cta__glow" aria-hidden="true" />
            <h2>Hiring? Reach thousands of great candidates.</h2>
            <p>Post your first role for free and start receiving applications today.</p>
            <div className="cta__actions">
              <Link className="btn btn--light btn--lg" to="/post-job">
                Post a Job
              </Link>
              <Link className="btn btn--ghost btn--lg" to="/jobs">
                Browse jobs
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
