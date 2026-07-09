import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'
import { useJobs } from '../context/JobsContext.jsx'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { savedIds } = useJobs()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark">✦</span>
          <span className="brand__name">Aurora</span>
        </Link>

        <nav className={`navbar__links ${open ? 'navbar__links--open' : ''}`}>
          <NavLink to="/" end className="navlink" onClick={() => setOpen(false)}>
            Home
          </NavLink>
          <NavLink to="/jobs" className="navlink" onClick={() => setOpen(false)}>
            Browse Jobs
          </NavLink>
          <NavLink to="/companies" className="navlink" onClick={() => setOpen(false)}>
            Companies
          </NavLink>
          <NavLink to="/saved" className="navlink navlink--saved" onClick={() => setOpen(false)}>
            Saved{savedIds.length > 0 && <span className="navlink__count">{savedIds.length}</span>}
          </NavLink>
          <Link
            className="btn btn--primary navbar__cta"
            to="/post-job"
            onClick={() => setOpen(false)}
          >
            Post a Job
          </Link>
        </nav>

        <div className="navbar__right">
          <ThemeToggle />
          <button
            className={`hamburger ${open ? 'hamburger--open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
