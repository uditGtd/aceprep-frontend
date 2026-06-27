import { lazy, Suspense } from 'react'
import Header from '../components/Header/Header.jsx'
import PageHero from '../components/PageHero/PageHero.jsx'
import Testimonials from '../components/Testimonials/Testimonials.jsx'

const BlogList = lazy(() => import('../components/BlogList/BlogList.jsx'))
const ContactForm = lazy(() => import('../components/ContactForm/ContactForm.jsx'))
const Footer = lazy(() => import('../components/Footer/Footer.jsx'))

function SectionFallback() {
  return <div className="section-fallback" />
}

function Blogs() {
  return (
    <>
      <Header />

      <PageHero
        title="Blog"
        image="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600&q=80"
      />

      <Suspense fallback={<SectionFallback />}>
        <BlogList />
      </Suspense>

      {/* <Suspense fallback={<SectionFallback />}>
        <Testimonials />
      </Suspense> */}

      <Suspense fallback={<SectionFallback />}>
        <ContactForm />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Footer />
      </Suspense>
    </>
  )
}

export default Blogs
