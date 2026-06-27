import benefitsImg from '../../assets/about-1.jpg'
import './Benefits.css'

const BENEFITS = [
  {
    title: 'Wide Range Of Courses',
    text: 'Choose from thousands of subjects and skills.',
  },
  {
    title: 'Cost-Effective',
    text: 'Often more affordable than traditional classroom learning.',
  },
  {
    title: 'Global Networking',
    text: 'Connect with learners and instructors from around the world.',
  },
]

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
      <path
        d="M6 10.2l2.6 2.6L14.5 7"
        fill="none"
        stroke="var(--success)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Benefits() {
  return (
    <section className="section benefits">
      <div className="container benefits__inner">
        <div className="benefits__content">
          <h2>Benefit Of Online Learning</h2>
          <p>
            We&apos;re developing an innovative Bootstrap-powered UI Kit
            tool designed specifically for developers, engineers,
            full-stack developers, and digital agencies.
          </p>

          <ul className="benefits__list">
            {BENEFITS.map((item) => (
              <li key={item.title}>
                <span className="benefits__icon">
                  <CheckIcon />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <button type="button" className="btn btn--primary">
            Create an Account
          </button>
        </div>

        <div className="benefits__media">
          <svg className="benefits__deco benefits__deco--arrow" viewBox="0 0 80 80" aria-hidden="true">
            <path
              d="M70 60 L20 20 M20 20 V42 M20 20 H42"
              fill="none"
              stroke="var(--success)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="6 6"
            />
          </svg>

          <svg className="benefits__deco benefits__deco--circle" viewBox="0 0 100 100" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r="44"
              fill="none"
              stroke="var(--success)"
              strokeWidth="3"
              strokeDasharray="10 8"
              strokeLinecap="round"
            />
          </svg>

          <img
            className="benefits__image"
            src={benefitsImg}
            alt="Student learning online from home"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

export default Benefits
