import aboutImg from '../../assets/about_img.png'
import './WhyChooseUs.css'

const FEATURES = [
  'Wide Range of Courses',
  'Cost-Effective',
  'Global Networking',
  'Get Certificate',
]

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="var(--success)" />
      <path
        d="M6 10.5l2.5 2.5 5.5-6"
        fill="none"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function WhyChooseUs() {
  return (
    <section className="section why-choose">
      <div className="container why-choose__inner">
        <div className="why-choose__content">
          <span className="categories__eyebrow">Why Choose Us</span>
          <h2>Why Choose LearnUp Online Platform For Grow My Career</h2>
          <p>
            We&apos;re developing an innovative Bootstrap-powered UI Kit
            tool designed specifically for developers, engineers,
            full-stack developers, and digital agencies.
          </p>
          <p>
            You made all the required mock-ups for commissioned layout,
            got all the approvals, built a tested code base or had them
            built, you decided on a content management system, got a
            license for it or adapted open source software for client&apos;s
            needs.
          </p>

          <ul className="why-choose__features">
            {FEATURES.map((feature) => (
              <li key={feature}>
                <CheckIcon />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <button type="button" className="btn btn--primary">
            Create an Account
          </button>
        </div>

        <div className="why-choose__media">
          <img className="why-choose__image" src={aboutImg} alt="College student studying" loading="lazy" />
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
