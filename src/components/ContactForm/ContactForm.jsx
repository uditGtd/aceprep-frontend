import { useState } from 'react'
import { FaUser, FaEnvelope, FaTag, FaCommentDots, FaPaperPlane } from 'react-icons/fa'
import contactImg from '../../assets/contact.png'
import './ContactForm.css'

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' }

function ContactForm() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setForm(INITIAL_FORM)
  }

  return (
    <section className="section contact-form-section">
      <div className="container">
        <div className="contact-form-card">
          <div className="contact-form-card__media">
            <img src={contactImg} alt="Student support team" loading="lazy" />
            <div className="contact-form-card__badge">
              <strong>&lt; 24 hrs</strong>
              <span>Average Response Time</span>
            </div>
          </div>

          <div className="contact-form-card__content">
            <h2>Get In Touch With Us</h2>
            <p>
              Have a question about a course, assessment, or your account? Send us a message and
              our team will get back to you shortly.
            </p>

            {submitted && (
              <div className="contact-form-card__success" role="status">
                Thanks! Your message has been sent — we&apos;ll reply within 24 hours.
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__row">
                <div className="contact-form__field">
                  <FaUser size={14} />
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-form__field">
                  <FaEnvelope size={14} />
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-form__field">
                <FaTag size={14} />
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-form__field contact-form__field--textarea">
                <FaCommentDots size={14} />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn--primary contact-form__submit">
                Send Message <FaPaperPlane size={13} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
