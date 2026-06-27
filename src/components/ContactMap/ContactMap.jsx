import './ContactMap.css'

function ContactMap() {
  return (
    <section className="contact-map">
      <div className="container">
        <div className="contact-map__frame">
          <iframe
            title="LearnUp Office Location"
            src="https://www.google.com/maps?q=4967+Sardis+Inc,+Victoria,+Montreal&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}

export default ContactMap
