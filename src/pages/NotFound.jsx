import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container section">
      <div className="empty glass">
        <span className="empty__icon">🛰️</span>
        <h1 className="notfound__code gradient-text">404</h1>
        <p>The page you're looking for drifted off into space.</p>
        <Link to="/" className="btn btn--primary">
          Take me home
        </Link>
      </div>
    </div>
  )
}