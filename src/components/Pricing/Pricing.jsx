import { useState } from 'react'
import './Pricing.css'

const PLANS = [
  {
    name: 'Basic',
    tagline: 'Best for getting started',
    monthly: 0,
    yearly: 0,
    features: [
      '3 Free Courses',
      'Limited Practice Tests',
      'Community Access',
      'Email Support',
    ],
    highlighted: false,
    cta: 'Get Started Free',
  },
  {
    name: 'Pro',
    tagline: 'Best for active learners',
    monthly: 29,
    yearly: 19,
    features: [
      'Unlimited Courses',
      'Unlimited Mock Tests',
      'Downloadable Resources',
      'Priority Email Support',
      'Course Completion Certificates',
    ],
    highlighted: true,
    cta: 'Start Pro Plan',
  },
  {
    name: 'Premium',
    tagline: 'Best for serious exam prep',
    monthly: 49,
    yearly: 35,
    features: [
      'Everything In Pro',
      '1:1 Mentor Sessions',
      'Personalized Study Plan',
      'Performance Analytics',
      '24/7 Priority Support',
    ],
    highlighted: false,
    cta: 'Start Premium Plan',
  },
]

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
      <path
        d="M5 10.5 8.5 14 15 6.5"
        fill="none"
        stroke="var(--success)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section className="section pricing">
      <div className="container">
        <div className="pricing__toggle">
          <span className={!yearly ? 'is-active' : ''}>Monthly</span>
          <button
            type="button"
            className={`pricing__switch ${yearly ? 'is-yearly' : ''}`}
            onClick={() => setYearly((prev) => !prev)}
            role="switch"
            aria-checked={yearly}
            aria-label="Toggle yearly billing"
          >
            <span className="pricing__switch-knob" />
          </button>
          <span className={yearly ? 'is-active' : ''}>
            Yearly <span className="pricing__save">Save 30%</span>
          </span>
        </div>

        <div className="pricing__grid">
          {PLANS.map((plan) => {
            const price = yearly ? plan.yearly : plan.monthly
            return (
              <div className={`pricing-card ${plan.highlighted ? 'is-highlighted' : ''}`} key={plan.name}>
                {plan.highlighted && <span className="pricing-card__badge">Most Popular</span>}

                <h3 className="pricing-card__name">{plan.name}</h3>
                <p className="pricing-card__tagline">{plan.tagline}</p>

                <div className="pricing-card__price">
                  <span className="pricing-card__currency">₹</span>
                  <span className="pricing-card__amount">{price}</span>
                  <span className="pricing-card__period">/ {yearly ? 'mo, billed yearly' : 'month'}</span>
                </div>

                <ul className="pricing-card__features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <CheckIcon />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`btn ${plan.highlighted ? 'btn--primary' : 'btn--outline'} pricing-card__cta`}
                >
                  {plan.cta}
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Pricing
