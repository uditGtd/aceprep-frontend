import { useState } from 'react'
import './Newsletter.css'

function Newsletter() {
  const [email, setEmail] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setEmail('')
  }

  return (
    <section className="section newsletter">
      <div className="container">
        <div className="newsletter__card">
          <div className="newsletter__copy">
            <h2>Stay Ahead with Expert Learning Tips</h2>
            <p>
              Subscribe to our newsletter and be the first to receive new courses,
              assessment updates, and career-boosting insights — straight to your inbox.
            </p>
            <div className="newsletter__trust">
              <span>No spam, ever</span>
              <span className="newsletter__trust-dot" />
              <span>Unsubscribe anytime</span>
              <span className="newsletter__trust-dot" />
              <span>Free forever</span>
            </div>
          </div>

          <form className="newsletter__form" onSubmit={handleSubmit}>
            <span className="newsletter__label">Stay Up To Date</span>
            <div className="newsletter__field">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="newsletter__submit">
                Subscribe
              </button>
            </div>
            <span className="newsletter__hint">
              By subscribing you agree to our <a href="#">Privacy Policy</a>
            </span>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Newsletter
