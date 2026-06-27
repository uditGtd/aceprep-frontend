import { useRef } from 'react'
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube } from 'react-icons/fa'
import './Team.css'

const SOCIAL_ICONS = [FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube]

const TEAM = [
  {
    name: 'Cameron Lee',
    role: 'Team Manager',
    color: 'var(--primary)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=160&h=160&fit=crop&q=80',
  },
  {
    name: 'Lauren Hayes',
    role: 'Team Manager',
    color: 'var(--primary)',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=160&h=160&fit=crop&q=80',
  },
  {
    name: 'Jessica Morgan',
    role: 'Team Manager',
    color: 'var(--primary)',
    avatar: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=160&h=160&fit=crop&q=80',
  },
  {
    name: 'Carlos Rodriguez',
    role: 'Team Manager',
    color: 'var(--primary)',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=160&h=160&fit=crop&q=80',
  },
]

function Team() {
  const trackRef = useRef(null)

  const scrollByCard = (direction) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('.team-card')
    const amount = (card?.offsetWidth || 280) + 24
    track.scrollBy({ left: direction * amount, behavior: 'smooth' })
  }

  return (
    <section className="section team">
      <div className="container">
        <div className="section-head">
          <h2>Meet Our Expert Team</h2>
          <p>Discover What Learners Around the World Are Saying About Our Courses</p>
        </div>

        <div className="team__carousel">
          <button
            type="button"
            className="team__arrow team__arrow--prev"
            aria-label="Previous team member"
            onClick={() => scrollByCard(-1)}
          >
            ‹
          </button>

          <div className="team__track" ref={trackRef}>
            {TEAM.map((member) => (
              <article className="team-card" key={member.name}>
                <span className="team-card__avatar" style={{ background: member.color }}>
                  <img src={member.avatar} alt={member.name} loading="lazy" />
                </span>
                <h3 className="team-card__name">{member.name}</h3>
                <p className="team-card__role">{member.role}</p>

                <div className="team-card__socials">
                  {SOCIAL_ICONS.map((Icon, index) => (
                    <a href="#" key={index} aria-label="Social link" className="team-card__social-link">
                      <Icon size={13} />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="team__arrow team__arrow--next"
            aria-label="Next team member"
            onClick={() => scrollByCard(1)}
          >
            ›
          </button>
        </div>
      </div>
    </section>
  )
}

export default Team
