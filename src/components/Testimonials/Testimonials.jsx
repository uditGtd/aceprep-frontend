import { useEffect, useRef } from 'react'
import testimonialBg from '../../assets/testimonial.jpg'
import './Testimonials.css'

const TESTIMONIALS = [
  {
    quote: 'Fantastic Platform With Quality Courses.',
    text: 'In a professional context it often happens that private or corporate clients corder a publication to be made and presented with the actual.',
    name: 'Jamie Brooks',
    role: 'Student',
    date: '10 Jul 2025',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80',
  },
  {
    quote: 'Excellent Support And Content.',
    text: 'In a professional context it often happens that private or corporate clients corder a publication to be made and presented with the actual.',
    name: 'Riley James',
    role: 'Student',
    date: '10 Jul 2025',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&q=80',
  },
  {
    quote: 'Very Satisfied With The Lessons.',
    text: 'In a professional context it often happens that private or corporate clients corder a publication to be made and presented with the actual.',
    name: 'Casey Allen',
    role: 'Student',
    date: '10 Jul 2025',
    avatar: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=80&h=80&fit=crop&q=80',
  },
]

function Testimonials() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)

  useEffect(() => {
    const MAX = 150 // must match the bg extension in CSS
    let ticking = false

    const update = () => {
      ticking = false
      const section = sectionRef.current
      const bg = bgRef.current
      if (!section || !bg) return

      const rect = section.getBoundingClientRect()
      const winH = window.innerHeight

      // Skip work when section is fully off-screen
      if (rect.bottom < 0 || rect.top > winH) return

      // progress: +1 when section entering from below, 0 centered, -1 leaving at top
      const sectionCenter = rect.top + rect.height / 2
      const progress = (sectionCenter - winH / 2) / (winH / 2 + rect.height / 2)

      // Move background opposite to scroll, clamped to ±MAX
      const y = Math.max(-MAX, Math.min(MAX, -progress * MAX))
      bg.style.transform = `translate3d(0, ${y}px, 0)`
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section className="section testimonials" ref={sectionRef}>
      <div
        className="testimonials__bg"
        ref={bgRef}
        style={{ backgroundImage: `url(${testimonialBg})` }}
      />
      <div className="testimonials__overlay" />
      <div className="container testimonials__body">
        <div className="section-head testimonials__head">
          <span className="section-eyebrow testimonials__eyebrow">Students Review</span>
          <h2>Hear From Our Students</h2>
          <p>Discover What Learners Around the World Are Saying About Our Courses</p>
        </div>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((item) => (
            <article className="testimonial-card" key={item.name}>
              <span className="testimonial-card__stars">★★★★★</span>
              <h3 className="testimonial-card__quote">&ldquo;{item.quote}&rdquo;</h3>
              <p className="testimonial-card__text">{item.text}</p>
              <div className="testimonial-card__author">
                <img className="testimonial-card__avatar" src={item.avatar} alt={item.name} loading="lazy" />
                <div>
                  <div className="testimonial-card__name">{item.name}</div>
                  <div className="testimonial-card__date">{item.date}</div>
                </div>
                <span className="testimonial-card__role">{item.role}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
