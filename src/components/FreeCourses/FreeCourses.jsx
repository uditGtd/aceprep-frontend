import './FreeCourses.css'

const FREE_COURSES = [
  {
    badge: 'HTML & Css3',
    color: '#a3123a',
    title: 'HTML Mastery: Complete Guide To HTML From Basics To Advanced',
    lectures: 32,
    level: 'Advance',
    rating: 4.9,
    reviews: '2.2k',
    instructor: 'Cody L.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=480&q=80',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&q=80',
  },
  {
    badge: 'Social Marketing',
    color: '#2e3bd8',
    title: 'Python Unleashed: Mastering JavaScript For Web Development',
    lectures: 45,
    level: 'Advance',
    rating: 4.9,
    reviews: '1.3k',
    instructor: 'Adam Lobby',
    image: 'https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?w=480&q=80',
    avatar: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=80&h=80&fit=crop&q=80',
  },
  {
    badge: 'WordPress',
    color: '#d8531f',
    title: 'Advanced WordPress Techniques: Dive Deep Into Styling And Layout',
    lectures: 65,
    level: 'Beginner',
    rating: 4.8,
    reviews: '4.3k',
    instructor: 'Ambus Komil',
    image: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=480&q=80',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80',
  },
  {
    badge: 'UI/UX Design',
    color: '#7a1244',
    title: 'Backend Development With Node.Js: Building Scalable Web Apps',
    lectures: 31,
    level: 'Beginner',
    rating: 4.9,
    reviews: '3.4k',
    instructor: 'Agnil Marcho',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=480&q=80',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80',
  },
]

function FreeCourses() {
  return (
    <section className="section free-courses">
      <div className="container">
        <div className="section-head">
          <h2>Browse Our Free Courses</h2>
          <p>Learn From Industry Experts and Advance Your Career with Practical Skills</p>
        </div>

        <div className="free-courses__grid">
          {FREE_COURSES.map((course) => (
            <article className="free-course-card" key={course.title}>
              <div className="free-course-card__thumb" style={{ background: course.color }}>
                <img className="free-course-card__image" src={course.image} alt={course.title} loading="lazy" />
                <span className="free-course-card__badge">{course.badge}</span>
                <button type="button" className="free-course-card__wishlist" aria-label="Save course">
                  ♡
                </button>
              </div>

              <div className="free-course-card__body">
                <div className="free-course-card__meta">
                  <span>{course.lectures} Lectures</span>
                  <span>{course.level}</span>
                </div>

                <h3 className="free-course-card__title">{course.title}</h3>

                <div className="free-course-card__rating">
                  <span className="free-course-card__stars">★★★★★</span>
                  <span>{course.rating} ({course.reviews})</span>
                </div>

                <div className="free-course-card__footer">
                  <div className="free-course-card__instructor">
                    <img className="free-course-card__avatar" src={course.avatar} alt={course.instructor} loading="lazy" />
                    <span>{course.instructor}</span>
                  </div>
                  <span className="free-course-card__price">Free</span>
                </div>

                <a href="#" className="free-course-card__link">
                  Enrolled Now →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="free-courses__footer">
          <button type="button" className="btn btn--outline">
            View All
          </button>
        </div>
      </div>
    </section>
  )
}

export default FreeCourses
