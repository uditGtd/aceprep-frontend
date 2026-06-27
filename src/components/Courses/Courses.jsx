import './Courses.css'

const COURSES = [
  {
    badge: 'Python',
    color: '#3b2e7e',
    title: 'HTML Mastery: Complete Guide To HTML From Basics To Advanced',
    lectures: 32,
    level: 'Advance',
    rating: 4.9,
    reviews: '2.2k',
    price: '$149',
    instructor: 'Cody L.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=480&q=80',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80',
  },
  {
    badge: 'JavaScript',
    color: '#1f4fd8',
    title: 'Python Unleashed: Mastering JavaScript For Web Development',
    lectures: 45,
    level: 'Advance',
    rating: 4.9,
    reviews: '1.3k',
    price: '$179',
    instructor: 'Adam Lobby',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=480&q=80',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80',
  },
  {
    badge: 'Woocommerce',
    color: '#1a1a1a',
    title: 'Advanced WordPress Techniques: Dive Deep Into Styling And Layout',
    lectures: 65,
    level: 'Beginner',
    rating: 4.8,
    reviews: '4.3k',
    price: '$199',
    instructor: 'Ambus Komil',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=480&q=80',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&q=80',
  },
  {
    badge: 'Node.js',
    color: '#df3b6b',
    title: 'Backend Development With Node.Js: Building Scalable Web Apps',
    lectures: 31,
    level: 'Beginner',
    rating: 4.9,
    reviews: '3.4k',
    price: '$155',
    instructor: 'Agnil Marcho',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=480&q=80',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&q=80',
  },
]

function Courses() {
  return (
    <section className="section courses">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Our Assessments</span>
          <h2>Explore Our Courses</h2>
          <p>Learn From Industry Experts and Advance Your Career with Practical Skills</p>
        </div>

        <div className="courses__grid">
          {COURSES.map((course) => (
            <article className="course-card" key={course.title}>
              <div className="course-card__thumb" style={{ background: course.color }}>
                <img className="course-card__image" src={course.image} alt={course.title} loading="lazy" />
                <span className="course-card__badge">{course.badge}</span>
                <button type="button" className="course-card__wishlist" aria-label="Save course">
                  ♡
                </button>
              </div>

              <div className="course-card__body">
                <div className="course-card__meta">
                  <span>{course.lectures} Lectures</span>
                  <span>{course.level}</span>
                </div>

                <h3 className="course-card__title">{course.title}</h3>

                <div className="course-card__rating">
                  <span className="course-card__stars">★★★★★</span>
                  <span>{course.rating} ({course.reviews})</span>
                </div>

                <div className="course-card__footer">
                  <div className="course-card__instructor">
                    <img className="course-card__avatar" src={course.avatar} alt={course.instructor} loading="lazy" />
                    <span>{course.instructor}</span>
                  </div>
                  <span className="course-card__price">{course.price}</span>
                </div>

                <a href="#" className="course-card__link">
                  Enrolled Now →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="courses__footer">
          <button type="button" className="btn btn--primary courses__view-all">
            View All Assessments
          </button>
        </div>
      </div>
    </section>
  )
}

export default Courses
