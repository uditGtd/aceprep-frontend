import { lazy, Suspense } from 'react'
import Header from '../components/Header/Header.jsx'
import PageHero from '../components/PageHero/PageHero.jsx'
import ContactForm from '../components/ContactForm/ContactForm.jsx'

const Benefits = lazy(() => import('../components/Benefits/Benefits.jsx'))
const Team = lazy(() => import('../components/Team/Team.jsx'))
const Newsletter = lazy(() => import('../components/Newsletter/Newsletter.jsx'))
const Footer = lazy(() => import('../components/Footer/Footer.jsx'))

function SectionFallback() {
  return <div className="section-fallback" />
}

function AboutUs() {
  return (
    <>
      <Header />

      <PageHero title="About Us" />

      <Suspense fallback={<SectionFallback />}>
        <Benefits />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Team />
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

export default AboutUs
