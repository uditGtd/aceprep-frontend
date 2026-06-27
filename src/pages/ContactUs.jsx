import { lazy, Suspense } from 'react'
import Header from '../components/Header/Header.jsx'
import PageHero from '../components/PageHero/PageHero.jsx'
import './ContactUs.css'

const ContactInfo = lazy(() => import('../components/ContactInfo/ContactInfo.jsx'))
const ContactForm = lazy(() => import('../components/ContactForm/ContactForm.jsx'))
const ContactMap = lazy(() => import('../components/ContactMap/ContactMap.jsx'))
const Newsletter = lazy(() => import('../components/Newsletter/Newsletter.jsx'))
const Footer = lazy(() => import('../components/Footer/Footer.jsx'))

function SectionFallback() {
  return <div className="section-fallback" />
}

function ContactUs() {
  return (
    <div className="contact-us-page">
      <Header />

      <PageHero
        title="Contact Us"
        image="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1600&q=80"
      />

      <Suspense fallback={<SectionFallback />}>
        <ContactInfo />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <ContactForm />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <ContactMap />
      </Suspense>

      {/* <Suspense fallback={<SectionFallback />}>
        <Newsletter />
      </Suspense> */}

      <Suspense fallback={<SectionFallback />}>
        <Footer />
      </Suspense>
    </div>
  )
}

export default ContactUs
