import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import './Assessments.css'

const CLASS_LEVELS = ['All Classes', 'Class 9', 'Class 10']
const TYPE_FILTERS = ['All', 'Mock Tests', 'Quizzes', 'Practice Sets', 'Previous Year Papers']
const SUBJECTS = [
  'All Subjects',
  'Mathematics',
  'Science',
  'Physics',
  'Chemistry',
  'English',
  'Reasoning',
  'Quantitative Aptitude',
  'General Awareness',
  'Current Affairs',
  'Computer Knowledge',
  'Banking Awareness',
]

const PARAM_TO_CLASS = {
  '9': 'Class 9',
  '10': 'Class 10',
  '11': 'Class 11',
  '12': 'Class 12',
  'competitive': 'Competitive',
}

const ASSESSMENTS = [
  // ── Class 9 ──
  {
    title: 'Science Full Mock Test – Class 9',
    category: 'Mock Tests',
    subject: 'Science',
    classLevel: 'Class 9',
    questions: 50,
    duration: 60,
    difficulty: 'Medium',
    attempts: '6.3k',
    progress: null,
    free: true,
  },
  {
    title: 'Mathematics Mock Test – Number Systems',
    category: 'Mock Tests',
    subject: 'Mathematics',
    classLevel: 'Class 9',
    questions: 40,
    duration: 45,
    difficulty: 'Medium',
    attempts: '5.1k',
    progress: 60,
    free: false,
  },
  {
    title: 'Science Chapter Quiz – Motion & Force',
    category: 'Quizzes',
    subject: 'Science',
    classLevel: 'Class 9',
    questions: 15,
    duration: 12,
    difficulty: 'Easy',
    attempts: '3.2k',
    progress: null,
    free: true,
  },
  {
    title: 'Logical Reasoning Quick Quiz',
    category: 'Quizzes',
    subject: 'Reasoning',
    classLevel: 'Class 9',
    questions: 20,
    duration: 15,
    difficulty: 'Easy',
    attempts: '8.1k',
    progress: 100,
    free: true,
  },
  {
    title: 'Mathematics Practice Set – Polynomials',
    category: 'Practice Sets',
    subject: 'Mathematics',
    classLevel: 'Class 9',
    questions: 25,
    duration: 30,
    difficulty: 'Medium',
    attempts: '4.4k',
    progress: null,
    free: true,
  },
  {
    title: 'English Grammar Practice Set – Class 9',
    category: 'Practice Sets',
    subject: 'English',
    classLevel: 'Class 9',
    questions: 30,
    duration: 25,
    difficulty: 'Easy',
    attempts: '3.8k',
    progress: 45,
    free: true,
  },
  {
    title: 'CBSE Class 9 Science Previous Year Paper 2023',
    category: 'Previous Year Papers',
    subject: 'Science',
    classLevel: 'Class 9',
    questions: 40,
    duration: 90,
    difficulty: 'Medium',
    attempts: '9.7k',
    progress: null,
    free: false,
  },
  {
    title: 'CBSE Class 9 Maths Previous Year Paper 2023',
    category: 'Previous Year Papers',
    subject: 'Mathematics',
    classLevel: 'Class 9',
    questions: 40,
    duration: 90,
    difficulty: 'Hard',
    attempts: '11.2k',
    progress: null,
    free: false,
  },

  // ── Class 10 ──
  {
    title: 'Mathematics Mock Test – Real Numbers & Algebra',
    category: 'Mock Tests',
    subject: 'Mathematics',
    classLevel: 'Class 10',
    questions: 30,
    duration: 40,
    difficulty: 'Medium',
    attempts: '7.5k',
    progress: null,
    free: true,
  },
  {
    title: 'Science Full Mock Test – Class 10',
    category: 'Mock Tests',
    subject: 'Science',
    classLevel: 'Class 10',
    questions: 50,
    duration: 60,
    difficulty: 'Hard',
    attempts: '8.9k',
    progress: 70,
    free: false,
  },
  {
    title: 'Science Chapter Quiz – Light & Reflection',
    category: 'Quizzes',
    subject: 'Science',
    classLevel: 'Class 10',
    questions: 20,
    duration: 15,
    difficulty: 'Easy',
    attempts: '5.4k',
    progress: null,
    free: true,
  },
  {
    title: 'Mathematics Quiz – Triangles & Circles',
    category: 'Quizzes',
    subject: 'Mathematics',
    classLevel: 'Class 10',
    questions: 15,
    duration: 12,
    difficulty: 'Medium',
    attempts: '4.2k',
    progress: 100,
    free: true,
  },
  {
    title: 'English Grammar Practice Set – Class 10',
    category: 'Practice Sets',
    subject: 'English',
    classLevel: 'Class 10',
    questions: 40,
    duration: 30,
    difficulty: 'Medium',
    attempts: '5.6k',
    progress: 45,
    free: true,
  },
  {
    title: 'Social Science Practice Set – History',
    category: 'Practice Sets',
    subject: 'General Awareness',
    classLevel: 'Class 10',
    questions: 35,
    duration: 35,
    difficulty: 'Easy',
    attempts: '3.1k',
    progress: null,
    free: false,
  },
  {
    title: 'CBSE Class 10 Science Board Paper 2023',
    category: 'Previous Year Papers',
    subject: 'Science',
    classLevel: 'Class 10',
    questions: 40,
    duration: 90,
    difficulty: 'Hard',
    attempts: '18.4k',
    progress: null,
    free: false,
  },
  {
    title: 'CBSE Class 10 Maths Board Paper 2023',
    category: 'Previous Year Papers',
    subject: 'Mathematics',
    classLevel: 'Class 10',
    questions: 40,
    duration: 90,
    difficulty: 'Hard',
    attempts: '22.1k',
    progress: 100,
    free: false,
  },

  // ── Competitive ──
  {
    title: 'Quantitative Aptitude Full Mock Test',
    category: 'Mock Tests',
    subject: 'Quantitative Aptitude',
    classLevel: 'Competitive',
    questions: 100,
    duration: 90,
    difficulty: 'Hard',
    attempts: '12.4k',
    progress: null,
    free: false,
  },
  {
    title: 'Current Affairs Weekly Quiz',
    category: 'Quizzes',
    subject: 'Current Affairs',
    classLevel: 'Competitive',
    questions: 25,
    duration: 20,
    difficulty: 'Easy',
    attempts: '9.8k',
    progress: null,
    free: true,
  },
  {
    title: 'Data Interpretation Practice Set',
    category: 'Practice Sets',
    subject: 'Quantitative Aptitude',
    classLevel: 'Competitive',
    questions: 30,
    duration: 35,
    difficulty: 'Hard',
    attempts: '4.9k',
    progress: null,
    free: false,
  },
  {
    title: 'SSC CGL 2023 Previous Year Paper',
    category: 'Previous Year Papers',
    subject: 'General Awareness',
    classLevel: 'Competitive',
    questions: 100,
    duration: 60,
    difficulty: 'Hard',
    attempts: '21.3k',
    progress: null,
    free: false,
  },
  {
    title: 'IBPS PO 2022 Previous Year Paper',
    category: 'Previous Year Papers',
    subject: 'Banking Awareness',
    classLevel: 'Competitive',
    questions: 80,
    duration: 60,
    difficulty: 'Medium',
    attempts: '15.7k',
    progress: 100,
    free: true,
  },
]

const DIFFICULTY_COLOR = {
  Easy: '#2bb673',
  Medium: '#f6b100',
  Hard: '#df3b6b',
}

const ICONS = {
  list: <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />,
  clock: <path d="M12 7v5l3 3M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />,
  users: <path d="M17 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 5 18.5V20M9.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM19 20v-1.5a3 3 0 0 0-2.2-2.9M15.5 5.1a3 3 0 0 1 0 5.8" />,
}

function MetaIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {ICONS[name]}
      </g>
    </svg>
  )
}

function Assessments() {
  const [searchParams] = useSearchParams()
  const [activeClass, setActiveClass] = useState('All Classes')
  const [activeSubject, setActiveSubject] = useState('All Subjects')
  const [activeType, setActiveType] = useState('All')

  useEffect(() => {
    const cls = PARAM_TO_CLASS[searchParams.get('class')]
    setActiveClass(cls || 'All Classes')
    setActiveSubject('All Subjects')
    setActiveType('All')
  }, [searchParams])

  const visible = ASSESSMENTS.filter((item) => {
    const classMatch = activeClass === 'All Classes' || item.classLevel === activeClass
    const subjectMatch = activeSubject === 'All Subjects' || item.subject === activeSubject
    const typeMatch = activeType === 'All' || item.category === activeType
    return classMatch && subjectMatch && typeMatch
  })

  return (
    <section className="section assessments">
      <div className="container">
        <div className="section-head">
          <h2>Practice With Real Assessments</h2>
          <p>Mock Tests, Quizzes, and Previous Year Papers to Track and Sharpen Your Exam Readiness</p>
        </div>

        {/* Dropdown filters */}
        <div className="assessments__dropdowns">
          <div className="assessments__select-wrap">
            <svg className="assessments__select-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 21s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
            </svg>
            <select
              className="assessments__select"
              value={activeClass}
              onChange={(e) => setActiveClass(e.target.value)}
            >
              {CLASS_LEVELS.map((cls) => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
            <svg className="assessments__select-caret" viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 7.5 10 12.5 15 7.5" />
            </svg>
          </div>

          <div className="assessments__select-wrap">
            <svg className="assessments__select-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 6h16M4 10h16M4 14h10M4 18h7" />
            </svg>
            <select
              className="assessments__select"
              value={activeSubject}
              onChange={(e) => setActiveSubject(e.target.value)}
            >
              {SUBJECTS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <svg className="assessments__select-caret" viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 7.5 10 12.5 15 7.5" />
            </svg>
          </div>
        </div>

        {/* Type filters */}
        <div className="assessments__filters">
          {TYPE_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`assessments__filter${activeType === filter ? ' is-active' : ''}`}
              onClick={() => setActiveType(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <div className="assessments__empty">
            <p>No assessments found for the selected filters.</p>
          </div>
        ) : (
          <div className="assessments__grid">
            {visible.map((item) => {
              const isCompleted = item.progress === 100
              const isInProgress = item.progress !== null && item.progress > 0 && item.progress < 100
              const ctaLabel = isCompleted ? 'View Result' : isInProgress ? 'Resume Test' : 'Start Test'

              return (
                <article className="assessment-card" key={item.title}>
                  <div className="assessment-card__top">
                    <span className="assessment-card__category">{item.category}</span>
                    <span
                      className="assessment-card__difficulty"
                      style={{ color: DIFFICULTY_COLOR[item.difficulty], background: `${DIFFICULTY_COLOR[item.difficulty]}1a` }}
                    >
                      {item.difficulty}
                    </span>
                  </div>

                  <h3 className="assessment-card__title">{item.title}</h3>
                  <span className="assessment-card__subject">{item.subject}</span>

                  <div className="assessment-card__meta">
                    <span><MetaIcon name="list" /> {item.questions} Qs</span>
                    <span><MetaIcon name="clock" /> {item.duration} Min</span>
                    <span><MetaIcon name="users" /> {item.attempts}</span>
                  </div>

                  {item.progress !== null && (
                    <div className="assessment-card__progress">
                      <div className="assessment-card__progress-track">
                        <div className="assessment-card__progress-fill" style={{ width: `${item.progress}%` }} />
                      </div>
                      <span>{item.progress}%</span>
                    </div>
                  )}

                  <div className="assessment-card__footer">
                    <span className="assessment-card__price">{item.free ? 'Free' : 'Premium'}</span>
                    <button type="button" className="btn btn--primary assessment-card__cta">
                      {ctaLabel}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default Assessments
