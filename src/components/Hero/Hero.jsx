import './Hero.css'

const STUDENT_AVATARS = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80',
]

function SearchIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <line x1="14.2" y1="14.2" x2="18" y2="18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

function Hero() {
  return (
    <section className="hero">
      <img
        className="hero__bg"
        src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=1600&q=80"
        alt="Student learning in classroom"
        loading="eager"
      />
      <div className="hero__overlay" />

      <div className="container hero__inner">
        <div className="hero__enrolled">
          <span className="hero__avatars">
            {STUDENT_AVATARS.map((src) => (
              <img key={src} src={src} alt="" />
            ))}
          </span>
          <span>2.5k+ Student Enrolled</span>
        </div>

        <h1 className="hero__title">
          Master New Skills With LearnUp
          <br />
          Expert-Led Courses
        </h1>

        <form className="hero__search" onSubmit={(e) => e.preventDefault()}>
          <div className="hero__search-field">
            <SearchIcon />
            <input type="text" placeholder="Search for courses, skills, and videos" />
          </div>
          <button type="submit" className="btn btn--primary">
            Search
          </button>
        </form>
      </div>
    </section>
  )
}

export default Hero
