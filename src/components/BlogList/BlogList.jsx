import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BLOG_POSTS } from '../../data/blogPosts.js'
import './BlogList.css'

const CATEGORIES = ['All', ...new Set(BLOG_POSTS.map((post) => post.tag))]

function BlogList() {
  const [activeCategory, setActiveCategory] = useState('All')

  const visiblePosts =
    activeCategory === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((post) => post.tag === activeCategory)

  return (
    <section className="section blog-list">
      <div className="container">
        <div className="blog-list__filters">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`blog-list__filter ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="blog-list__grid">
          {visiblePosts.map((post) => (
            <article className="blog-card" key={post.slug}>
              <Link to={`/blogs/${post.slug}`} className="blog-card__thumb">
                <img src={post.image} alt={post.title} loading="lazy" />
              </Link>

              <div className="blog-card__body">
                <span className="blog-card__tag">{post.tag}</span>
                <h3 className="blog-card__title">
                  <Link to={`/blogs/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="blog-card__excerpt">{post.excerpt}</p>

                <div className="blog-card__meta">
                  <img className="blog-card__avatar" src={post.avatar} alt={post.author} loading="lazy" />
                  <span>{post.author}</span>
                  <span className="blog-card__dot" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BlogList
