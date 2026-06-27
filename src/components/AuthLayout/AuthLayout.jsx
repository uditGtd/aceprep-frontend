import { Link } from 'react-router-dom'
import logo from '../../assets/aceprep_logo.png'
import './AuthLayout.css'

function AuthLayout({ children, image, quote, author, topLinkLabel, topLinkText, topLinkTo }) {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__media">
          <img src={image} alt="" loading="eager" />
          <div className="auth-card__media-overlay" />

          {/* <Link to="/" className="auth-card__brand">
            Ace Prep
          </Link> */}

          {quote && (
            <div className="auth-card__quote">
              <p>{quote}</p>
              {author && <span>{author}</span>}
            </div>
          )}
        </div>

        <div className="auth-card__form">
          {topLinkText && (
            <div className="auth-card__top-link">
              {topLinkLabel} <Link to={topLinkTo}>{topLinkText}</Link>
            </div>
          )}

          <div className="auth-card__form-inner">
            <Link to="/" className="auth-card__logo">
              <img src={logo} alt="Ace Prep" />
            </Link>

            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout
