import { lazy, Suspense } from 'react'
import Header from '../components/Header/Header.jsx'
import Hero from '../components/Hero/Hero.jsx'
import Team from '../components/Team/Team.jsx'

const About = lazy(() => import('../components/About/About.jsx'))
const WhyChooseUs = lazy(() => import('../components/WhyChooseUs/WhyChooseUs.jsx'))
const Categories = lazy(() => import('../components/Categories/Categories.jsx'))
const ProcessSteps = lazy(() => import('../components/ProcessSteps/ProcessSteps.jsx'))
const Courses = lazy(() => import('../components/Courses/Courses.jsx'))
const FreeCourses = lazy(() => import('../components/FreeCourses/FreeCourses.jsx'))
const Testimonials = lazy(() => import('../components/Testimonials/Testimonials.jsx'))
const Insights = lazy(() => import('../components/Insights/Insights.jsx'))
const Newsletter = lazy(() => import('../components/Newsletter/Newsletter.jsx'))
const Footer = lazy(() => import('../components/Footer/Footer.jsx'))
const ContactForm = lazy(() => import('../components/ContactForm/ContactForm.jsx'))

function SectionFallback() {
  return <div className="section-fallback" />
}

function Home() {
  return (
    <>
      <Header />

      <Hero />

      <Suspense fallback={<SectionFallback />}>
        <About />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <WhyChooseUs />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Categories />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <ProcessSteps />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Courses />
      </Suspense>

      {/* <Suspense fallback={<SectionFallback />}>
        <FreeCourses />
      </Suspense> */}

      <Suspense fallback={<SectionFallback />}>
        <Testimonials />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Insights />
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

export default Home
