import './Categories.css'

const STEPS = [
  {
    num: 1,
    title: 'Choose Your Category',
    desc: 'Browse from our wide range of expert-curated subjects.',
  },
  {
    num: 2,
    title: 'Pick Your Course',
    desc: 'Select from carefully designed courses by industry experts.',
  },
  {
    num: 3,
    title: 'Start Learning',
    desc: 'Learn at your own pace, anytime and from anywhere.',
  },
]

const SERVICE_CARDS = [
  {
    icon: 'code',
    name: 'Web Development',
    desc: 'Build modern, responsive websites and web applications.',
  },
  {
    icon: 'pen',
    name: 'UI/UX Design',
    desc: 'Create intuitive and beautiful digital experiences.',
  },
  {
    icon: 'megaphone',
    name: 'Digital Marketing',
    desc: 'Master SEO, social media, and online growth strategies.',
  },
  {
    icon: 'laptop',
    name: 'IT & Software',
    desc: 'Explore software development, cloud, and tech fundamentals.',
  },
]

const ICONS = {
  code: <path d="M9 6 4 12l5 6M15 6l5 6-5 6" />,
  pen: <path d="M4 20l4-1 11-11-3-3L5 16z" />,
  megaphone: <path d="M3 11v2a2 2 0 0 0 2 2h1l2 5 2-1-1-4h2l9 4V6l-9 4H6a2 2 0 0 0-2 2z" />,
  laptop: <path d="M4 5h16v10H4zM2 19h20" />,
}

function ServiceIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      <g fill="none" stroke="var(--primary)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {ICONS[name]}
      </g>
    </svg>
  )
}

function Categories() {
  return (
    <section className="section categories">
      <div className="container categories__inner">

        <div className="categories__left">
          <span className="categories__eyebrow">Our Services</span>
          <h2 className="categories__heading">
            Discover <span>Categories</span>
          </h2>
          <p className="categories__desc">
            Browse a Wide Range of Subjects to Start Learning What You Love
          </p>

          <ol className="categories__steps">
            {STEPS.map((step) => (
              <li key={step.num} className="categories__step">
                <span className="categories__step-num">{step.num}</span>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <button type="button" className="btn btn--primary">
            Browse All Categories →
          </button>
        </div>

        <div className="categories__right">
          {SERVICE_CARDS.map((card) => (
            <div key={card.name} className="service-card">
              <span className="service-card__icon">
                <ServiceIcon name={card.icon} />
              </span>
              <h3 className="service-card__name">{card.name}</h3>
              <p className="service-card__desc">{card.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Categories
