import './ContactInfo.css'

const INFO = [
  {
    title: 'Our Location',
    lines: ['4967 Sardis Inc, Victoria 8007,', 'Montreal United State'],
    icon: 'pin',
  },
  {
    title: 'Phone Number',
    lines: ['+1 246-345-0095', 'Mon - Fri, 9am - 6pm'],
    icon: 'phone',
  },
  {
    title: 'Email Address',
    lines: ['support@learnup.com', 'We reply within 24 hours'],
    icon: 'mail',
  },
]

const ICONS = {
  pin: <path d="M12 21s7-7.2 7-12a7 7 0 1 0-14 0c0 4.8 7 12 7 12ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  phone: <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  mail: <path d="M4 6h16v12H4ZM4 6l8 7 8-7" />,
}

function InfoIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <g fill="none" stroke="var(--primary)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {ICONS[name]}
      </g>
    </svg>
  )
}

function ContactInfo() {
  return (
    <section className="section contact-info">
      <div className="container contact-info__grid">
        {INFO.map((item) => (
          <div className="contact-info-card" key={item.title}>
            <span className="contact-info-card__icon">
              <InfoIcon name={item.icon} />
            </span>
            <h3>{item.title}</h3>
            {item.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default ContactInfo
