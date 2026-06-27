import { lazy, Suspense } from 'react'
import { useParams } from 'react-router-dom'
import Header from '../components/Header/Header.jsx'
import PageHero from '../components/PageHero/PageHero.jsx'
import { getBlogPostBySlug } from '../data/blogPosts.js'

const BlogPost = lazy(() => import('../components/BlogPost/BlogPost.jsx'))
const Newsletter = lazy(() => import('../components/Newsletter/Newsletter.jsx'))
const Footer = lazy(() => import('../components/Footer/Footer.jsx'))

function SectionFallback() {
  return <div className="section-fallback" />
}

function BlogDetails() {
  const { slug } = useParams()
  const post = getBlogPostBySlug(slug)

  return (
    <>
      <Header />

      <PageHero title={post ? post.title : 'Post Not Found'} image={post?.image} />

      <Suspense fallback={<SectionFallback />}>
        <BlogPost />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Newsletter />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Footer />
      </Suspense>
    </>
  )
}

export default BlogDetails
