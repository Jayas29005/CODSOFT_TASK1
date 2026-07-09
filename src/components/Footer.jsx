import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Link to="/" className="brand">
            <span className="brand__mark">✦</span>
            <span className="brand__name">Aurora</span>
          </Link>
          <p className="footer__tagline">
            The modern job board. Find work you love — apply in minutes.
          </p>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <h4>Product</h4>
            <Link to="/jobs">Browse jobs</Link>
            <Link to="/post-job">Post a job</Link>
            <Link to="/companies">Companies</Link>
          </div>
          <div className="footer__col">
            <h4>Company</h4>
            <a href="#" onClick={(e) => e.preventDefault()}>About</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Blog</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Careers</a>
          </div>
          <div className="footer__col">
            <h4>Legal</h4>
            <a href="#" onClick={(e) => e.preventDefault()}>Privacy</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Terms</a>
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} Aurora. Frontend demo — data is mocked.</p>
        <p>Built with React · Vite</p>
      </div>
    </footer>
  )
}