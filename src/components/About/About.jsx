import { Link } from 'react-router-dom'
import './About.css'

const STATS = [
  { value: '12+', label: 'Years Experience' },
  { value: '50k+', label: 'Students Enrolled' },
  { value: '120+', label: 'Expert Instructors' },
]

function About() {
  return (
    <section className="section about-home">
      <div className="container about-home__inner">
        <div className="about-home__media">
          <img
            className="about-home__image-main"
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80"
            alt="LearnUp students collaborating"
            loading="lazy"
          />
          <img
            className="about-home__image-secondary"
            src="https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=320&q=80"
            alt="Student learning online"
            loading="lazy"
          />

          <div className="about-home__badge">
            <strong>12+</strong>
            <span>Years of Experience</span>
          </div>
        </div>

        <div className="about-home__content">
          <span className="categories__eyebrow">About Us</span>
          <h2>We Help Learners Achieve Their Goals, Faster</h2>
          <p>
            LearnUp brings together expert-led courses, real assessments, and a supportive
            community so you can build in-demand skills with confidence — whether you&apos;re
            switching careers, leveling up, or prepping for your next big exam.
          </p>

          <div className="about-home__stats">
            {STATS.map((stat, index) => (
              <div className="about-home__stat" key={stat.label}>
                {index !== 0 && <span className="about-home__stat-divider" />}
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <Link to="/about-us" className="btn btn--primary">
            Learn More About Us
          </Link>
        </div>
      </div>
    </section>
  )
}

export default About
