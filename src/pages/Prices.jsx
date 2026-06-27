import { lazy, Suspense } from 'react'
import Header from '../components/Header/Header.jsx'
import PageHero from '../components/PageHero/PageHero.jsx'

const Pricing = lazy(() => import('../components/Pricing/Pricing.jsx'))
const Newsletter = lazy(() => import('../components/Newsletter/Newsletter.jsx'))
const Footer = lazy(() => import('../components/Footer/Footer.jsx'))

function SectionFallback() {
  return <div className="section-fallback" />
}

function Prices() {
  return (
    <>
      <Header />

      <PageHero
        title="Pricing"
        image="https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=1600&q=80"
      />

      <Suspense fallback={<SectionFallback />}>
        <Pricing />
      </Suspense>

      {/* <Suspense fallback={<SectionFallback />}>
        <Newsletter />
      </Suspense> */}

      <Suspense fallback={<SectionFallback />}>
        <Footer />
      </Suspense>
    </>
  )
}

export default Prices
