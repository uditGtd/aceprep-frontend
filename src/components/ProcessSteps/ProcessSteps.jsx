import { useState, useEffect, useRef } from 'react'
import './ProcessSteps.css'

const STEPS = [
  {
    num: '01',
    title: 'Research & Analyze',
    desc: 'We assess your current knowledge level and identify the exact gaps holding you back from your target exam score.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900&q=80',
  },
  {
    num: '02',
    title: 'Choose Your Path',
    desc: 'Get a personalized learning roadmap tailored to your specific exam goals and available study time.',
    image: 'https://images.unsplash.com/photo-1484807352052-23338990c6c6?w=900&q=80',
  },
  {
    num: '03',
    title: 'Learn & Practice',
    desc: 'Engage with expert-led video content, mock tests, and hands-on practice sessions designed for real results.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=80',
  },
  {
    num: '04',
    title: 'Get Certified',
    desc: 'Complete your assessments, earn industry-recognized certificates, and unlock your dream career opportunity.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900&q=80',
  },
]

function ProcessSteps() {
  const [active, setActive] = useState(0)
  const [animating, setAnimating] = useState(false)
  const [bgPos, setBgPos] = useState({ x: 50, y: 50 })
  const timerRef = useRef(null)
  const rightRef = useRef(null)

  const goTo = (index) => {
    if (animating || index === active) return
    setAnimating(true)
    setActive(index)
    setTimeout(() => setAnimating(false), 500)
  }

  const next = () => goTo((active + 1) % STEPS.length)

  useEffect(() => {
    timerRef.current = setInterval(next, 1000)
    return () => clearInterval(timerRef.current)
  }, [active])

  const handleMouseMove = (e) => {
    const rect = rightRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setBgPos({
      x: 50 + (x - 50) * 0.2,
      y: 50 + (y - 50) * 0.2,
    })
  }

  const handleMouseLeave = () => setBgPos({ x: 50, y: 50 })

  const step = STEPS[active]

  return (
    <section className="process section">
      <div className="container process__inner">

        {/* Left — text */}
        <div className="process__left">
          <span className="categories__eyebrow">Our Process</span>

          <div className="process__content-wrap">
            <div className="process__content" key={active}>
              <h2 className="process__title">{step.title}</h2>
              <span className="process__accent" />
              <p className="process__desc">{step.desc}</p>
            </div>
          </div>

          <div className="process__controls">
            <button
              className="process__arrow"
              onClick={() => goTo((active - 1 + STEPS.length) % STEPS.length)}
              aria-label="Previous step"
            >
              ←
            </button>

            <div className="process__dots">
              {STEPS.map((_, i) => (
                <button
                  key={i}
                  className={`process__dot${i === active ? ' process__dot--active' : ''}`}
                  onClick={() => goTo(i)}
                  aria-label={`Step ${i + 1}`}
                />
              ))}
            </div>

            <button
              className="process__arrow"
              onClick={next}
              aria-label="Next step"
            >
              →
            </button>
          </div>
        </div>

        {/* Right — number with parallax image */}
        <div
          className="process__right"
          ref={rightRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="process__num-wrap" key={active}>
            <span
              className="process__num"
              style={{
                backgroundImage: `url(${step.image})`,
                backgroundPosition: `${bgPos.x}% ${bgPos.y}%`,
              }}
            >
              {step.num}
            </span>
          </div>
        </div>

      </div>
    </section>
  )
}

export default ProcessSteps
