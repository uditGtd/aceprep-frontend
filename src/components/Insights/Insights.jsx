import { Link } from 'react-router-dom'
import './Insights.css'

const POSTS = [
  {
    tag: 'Tutorial',
    title: 'Top 10 Online Courses To Boost Your Career In 2025',
    author: 'Lisa Menon',
    date: 'Jul 13 2025',
    readTime: '02 Min Read',
    color: '#dfe7f5',
    image: 'https://images.unsplash.com/photo-1588072432836-e10032774350?w=480&q=80',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&q=80',
  },
  {
    tag: 'Tutorial',
    title: 'How To Stay Motivated While Learning From Home',
    author: 'Jason Reed',
    date: 'Jul 08 2025',
    readTime: '06 Min Read',
    color: '#e9e3d8',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=480&q=80',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&q=80',
  },
  {
    tag: 'Tutorial',
    title: 'The Best Platforms For Learning Programming Online',
    author: 'Matt Cooper',
    date: 'Jul 17 2025',
    readTime: '04 Min Read',
    color: '#1c3b34',
    image: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?w=480&q=80',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&q=80',
  },
]

function Insights() {
  return (
    <section className="section insights">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">News & Blogs</span>
          <h2>News & Blogs</h2>
          <p>Stay Informed with the Latest News, Tips, and Trends in Online Learning</p>
        </div>

        <div className="insights__grid">
          {POSTS.map((post) => (
            <article className="insight-card" key={post.title}>
              <div className="insight-card__thumb" style={{ background: post.color }}>
                <img className="insight-card__image" src={post.image} alt={post.title} loading="lazy" />
              </div>

              <div className="insight-card__body">
                <span className="insight-card__tag">{post.tag}</span>
                <h3 className="insight-card__title">{post.title}</h3>

                <div className="insight-card__meta">
                  <img className="insight-card__avatar" src={post.avatar} alt={post.author} loading="lazy" />
                  <span>{post.author}</span>
                  <span className="insight-card__dot" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="insights__footer">
          <Link to="/blogs" className="btn btn--primary insights__view-all">
            View All
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Insights
