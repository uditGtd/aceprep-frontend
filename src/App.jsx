import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import BackToTop from './components/BackToTop/BackToTop.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const AboutUs = lazy(() => import('./pages/AboutUs.jsx'))
const Assessments = lazy(() => import('./pages/Assessments.jsx'))
const Blogs = lazy(() => import('./pages/Blogs.jsx'))
const BlogDetails = lazy(() => import('./pages/BlogDetails.jsx'))
const Faqs = lazy(() => import('./pages/Faqs.jsx'))
const Prices = lazy(() => import('./pages/Prices.jsx'))
const ContactUs = lazy(() => import('./pages/ContactUs.jsx'))
const Login = lazy(() => import('./pages/Login.jsx'))
const SignUp = lazy(() => import('./pages/SignUp.jsx'))

function App() {
  return (
    <>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/assessments" element={<Assessments />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blogs/:slug" element={<BlogDetails />} />
          <Route path="/faqs" element={<Faqs />} />
          <Route path="/prices" element={<Prices />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
        </Routes>
      </Suspense>

      <BackToTop />
    </>
  )
}

export default App
