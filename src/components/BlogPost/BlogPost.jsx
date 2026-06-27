import { Link, useParams } from 'react-router-dom'
import { FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa'
import { BLOG_POSTS, getBlogPostBySlug } from '../../data/blogPosts.js'
import './BlogPost.css'

function BlogPost() {
  const { slug } = useParams()
  const post = getBlogPostBySlug(slug)

  if (!post) {
    return (
      <section className="section blog-post">
        <div className="container blog-post__not-found">
          <h2>Post Not Found</h2>
          <p>The article you&apos;re looking for doesn&apos;t exist or may have been moved.</p>
          <Link to="/blogs" className="btn btn--primary">
            Back To Blog
          </Link>
        </div>
      </section>
    )
  }

  const recentPosts = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 4)
  const categories = [...new Set(BLOG_POSTS.map((item) => item.tag))]

  return (
    <section className="section blog-post">
      <div className="container blog-post__inner">
        <article className="blog-post__content">
          <img className="blog-post__cover" src={post.image} alt={post.title} loading="lazy" />

          <div className="blog-post__meta">
            <img className="blog-post__avatar" src={post.avatar} alt={post.author} loading="lazy" />
            <span>{post.author}</span>
            <span className="blog-post__dot" />
            <span>{post.date}</span>
            <span className="blog-post__dot" />
            <span>{post.readTime}</span>
          </div>

          <h1 className="blog-post__title">{post.title}</h1>

          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          <div className="blog-post__share">
            <span>Share This Article</span>
            <div className="blog-post__share-links">
              <a href="#" aria-label="Share on Facebook">
                <FaFacebookF size={13} />
              </a>
              <a href="#" aria-label="Share on Twitter">
                <FaTwitter size={13} />
              </a>
              <a href="#" aria-label="Share on LinkedIn">
                <FaLinkedinIn size={13} />
              </a>
            </div>
          </div>
        </article>

        <aside className="blog-post__sidebar">
          <div className="blog-post__widget">
            <h4>Categories</h4>
            <ul>
              {categories.map((category) => (
                <li key={category}>
                  <Link to="/blogs">{category}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="blog-post__widget">
            <h4>Recent Posts</h4>
            <ul className="blog-post__recent">
              {recentPosts.map((item) => (
                <li key={item.slug}>
                  <Link to={`/blogs/${item.slug}`} className="blog-post__recent-link">
                    <img src={item.image} alt={item.title} loading="lazy" />
                    <div>
                      <span className="blog-post__recent-title">{item.title}</span>
                      <span className="blog-post__recent-date">{item.date}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default BlogPost
