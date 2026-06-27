import { useState } from 'react'
import './Faq.css'

const CATEGORIES = ['General', 'Courses', 'Payments', 'Account']

const FAQS = {
  General: [
    {
      question: 'What is LearnUp and how does it work?',
      answer:
        'LearnUp is an online learning platform that connects learners with expert-led courses, mock tests, and practice assessments. Browse a course, enroll, and learn at your own pace from any device.',
    },
    {
      question: 'Do I need any prior experience to start a course?',
      answer:
        'No. Most of our courses are designed for beginners and include foundational lessons before moving into advanced topics. Each course page lists the recommended skill level.',
    },
    {
      question: 'Can I access courses on my mobile device?',
      answer:
        'Yes, the platform is fully responsive and works on phones, tablets, and desktops, so you can continue learning wherever you are.',
    },
  ],
  Courses: [
    {
      question: 'Will I get a certificate after completing a course?',
      answer:
        'Yes, every completed course comes with a shareable certificate you can add to your resume or LinkedIn profile.',
    },
    {
      question: 'How long do I have access to a course after enrolling?',
      answer:
        'Once enrolled, you get lifetime access to the course content, including any future updates made by the instructor.',
    },
    {
      question: 'Can I download lessons to watch offline?',
      answer:
        'Select courses support offline downloads through the platform so you can keep learning without an internet connection.',
    },
  ],
  Payments: [
    {
      question: 'What payment methods are supported?',
      answer:
        'We accept all major credit/debit cards, UPI, and net banking. All payments are processed securely through encrypted channels.',
    },
    {
      question: 'Do you offer refunds?',
      answer:
        'Yes, we offer a 7-day money-back guarantee on all paid courses and assessment plans if you are not satisfied.',
    },
  ],
  Account: [
    {
      question: 'How do I reset my password?',
      answer:
        'Go to the sign-in page and click "Forgot Password" to receive a reset link on your registered email address.',
    },
    {
      question: 'Can I switch between a student and tutor account?',
      answer:
        'Yes, you can apply to become a tutor from your account settings without losing access to your existing learner profile.',
    },
  ],
}

function ChevronIcon({ open }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="16"
      height="16"
      aria-hidden="true"
      className={`faq-item__chevron ${open ? 'is-open' : ''}`}
    >
      <path
        d="M5 7.5 10 12.5 15 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Faq() {
  const [activeCategory, setActiveCategory] = useState('General')
  const [openIndex, setOpenIndex] = useState(0)

  const items = FAQS[activeCategory]

  const selectCategory = (category) => {
    setActiveCategory(category)
    setOpenIndex(0)
  }

  return (
    <section className="section faq">
      <div className="container faq__inner">
        <div className="faq__categories">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`faq__category ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => selectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="faq__list">
          {items.map((item, index) => {
            const open = index === openIndex
            return (
              <div className={`faq-item ${open ? 'is-open' : ''}`} key={item.question}>
                <button
                  type="button"
                  className="faq-item__question"
                  onClick={() => setOpenIndex(open ? -1 : index)}
                  aria-expanded={open}
                >
                  {item.question}
                  <ChevronIcon open={open} />
                </button>
                <div className="faq-item__answer">
                  <div className="faq-item__answer-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Faq
