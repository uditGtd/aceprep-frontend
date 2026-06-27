import { lazy, Suspense } from 'react'
import Header from '../components/Header/Header.jsx'
import PageHero from '../components/PageHero/PageHero.jsx'
import Categories from '../components/Categories/Categories.jsx'
import ContactForm from '../components/ContactForm/ContactForm.jsx'

const AssessmentStats = lazy(() => import('../components/AssessmentStats/AssessmentStats.jsx'))
const AssessmentsList = lazy(() => import('../components/Assessments/Assessments.jsx'))
const Newsletter = lazy(() => import('../components/Newsletter/Newsletter.jsx'))
const Footer = lazy(() => import('../components/Footer/Footer.jsx'))

function SectionFallback() {
  return <div className="section-fallback" />
}

function Assessments() {
  return (
    <>
      <Header />

      <PageHero
        title="Assessments"
        image="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1600&q=80"
      />

      {/* <Suspense fallback={<SectionFallback />}>
        <AssessmentStats />
      </Suspense> */}

      {/* <Suspense fallback={<SectionFallback />}>
        <Categories />
      </Suspense> */}


      <Suspense fallback={<SectionFallback />}>
        <AssessmentsList />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <ContactForm />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Footer />
      </Suspense>
    </>
  )
}

export default Assessments
