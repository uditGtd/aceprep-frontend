import { lazy, Suspense } from 'react'
import Header from '../components/Header/Header.jsx'
import PageHero from '../components/PageHero/PageHero.jsx'
import ContactForm from '../components/ContactForm/ContactForm.jsx'

const Faq = lazy(() => import('../components/Faq/Faq.jsx'))
const Newsletter = lazy(() => import('../components/Newsletter/Newsletter.jsx'))
const Footer = lazy(() => import('../components/Footer/Footer.jsx'))

function SectionFallback() {
  return <div className="section-fallback" />
}

function Faqs() {
  return (
    <>
      <Header />

      <PageHero
        title="FAQs"
        image="https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1600&q=80"
      />

      <Suspense fallback={<SectionFallback />}>
        <Faq />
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

export default Faqs
