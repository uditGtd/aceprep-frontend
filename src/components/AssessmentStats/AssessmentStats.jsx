import './AssessmentStats.css'

const STATS = [
  { value: '120+', label: 'Assessments Available', color: '#1670e8', icon: 'file' },
  { value: '45k+', label: 'Tests Attempted', color: '#2bb673', icon: 'check' },
  { value: '92%', label: 'Avg. Completion Rate', color: '#f6b100', icon: 'chart' },
  { value: '8k+', label: 'Questions In Bank', color: '#df3b6b', icon: 'stack' },
]

const ICONS = {
  file: <path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM14 3v4h4M9 13h6M9 16.5h6" />,
  check: <path d="M4 12.5 9 17l11-11" />,
  chart: <path d="M4 20V10M11 20V4M18 20v-7" />,
  stack: <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3ZM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5" />,
}

function StatIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {ICONS[name]}
      </g>
    </svg>
  )
}

function AssessmentStats() {
  return (
    <section className="assessment-stats">
      <div className="container assessment-stats__grid">
        {STATS.map((stat) => (
          <div className="assessment-stats__card" key={stat.label}>
            <span className="assessment-stats__icon" style={{ background: `${stat.color}1a`, color: stat.color }}>
              <StatIcon name={stat.icon} />
            </span>
            <div>
              <strong>{stat.value}</strong>
              <p>{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AssessmentStats
