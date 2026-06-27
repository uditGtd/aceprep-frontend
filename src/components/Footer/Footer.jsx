import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaMapMarkerAlt, FaPhone, FaWhatsapp } from 'react-icons/fa'
import logo from '../../assets/logo-1.png'
import './Footer.css'

const LINK_COLUMNS = [
  {
    title: 'Navigations',
    links: [
      { label: 'About Us', to: '/about-us' },
      { label: 'FAQs Page', to: '/faqs' },
      { label: 'Pricing', to: '/prices' },
      { label: 'Contact', to: '/contact-us' },
      { label: 'Blog', to: '/blogs' },
    ],
  },
  {
    title: 'New Categories',
    links: [
      { label: 'Designing' },
      { label: 'Business' },
      { label: 'Software' },
      { label: 'WordPress' },
      { label: 'PHP' },
    ],
  },
  // {
  //   title: 'Help & Support',
  //   links: [
  //     { label: 'Documentation' },
  //     { label: 'Live Chat' },
  //     { label: 'Mail Us' },
  //     { label: 'Privacy' },
  //     { label: 'Faqs', to: '/faqs' },
  //   ],
  // },
]

const SOCIALS = [
  { name: 'Facebook', Icon: FaFacebookF, slug: 'facebook' },
  { name: 'Instagram', Icon: FaInstagram, slug: 'instagram' },
  { name: 'Twitter', Icon: FaTwitter, slug: 'twitter' },
  { name: 'LinkedIn', Icon: FaLinkedinIn, slug: 'linkedin' },
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__logo">
            <span className="site-footer__logo-mark">
              <img src={logo} alt="Ace Prep" />
            </span>
          </Link>
          <p>LearnUp brings together expert-led courses, real assessments, and a supportive community so you can build in-demand skills with confidence.</p>
          <ul className="site-footer__socials site-footer__socials--brand">
            {SOCIALS.map(({ name, Icon, slug }) => (
              <li key={name}>
                <a href="#" aria-label={name} className={`site-footer__social-link site-footer__social-link--${slug}`}>
                  <Icon size={15} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {LINK_COLUMNS.map((column) => (
          <div className="site-footer__column" key={column.title}>
            <h4>{column.title}</h4>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  {link.to ? <Link to={link.to}>{link.label}</Link> : <a href="#">{link.label}</a>}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="site-footer__column">
          <h4>Get In Touch</h4>
          <div className="site-footer__contact">
            <div className="site-footer__contact-item">
              <FaMapMarkerAlt className="site-footer__contact-icon" />
              <span>123, Learning Lane, Sector 18, New Delhi – 110001</span>
            </div>
            <a href="tel:+911234567890" className="site-footer__contact-item">
              <FaPhone className="site-footer__contact-icon" />
              <span>+91 12345 67890</span>
            </a>
            <a href="https://wa.me/911234567890" target="_blank" rel="noreferrer" className="site-footer__contact-item site-footer__contact-item--wa">
              <FaWhatsapp className="site-footer__contact-icon" />
              <span>+91 12345 67890</span>
            </a>
            <div className="site-footer__map">
              <iframe
                title="Our Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.1990%2C28.6050%2C77.2190%2C28.6200&amp;layer=mapnik&amp;marker=28.6139%2C77.2090"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>

      <div className="site-footer__rule" />
      <div className="container site-footer__bottom">
        <p>© {new Date().getFullYear()} Aceprep. All Rights Reserved. || Powered by <a href="https://www.gotechdigi.com/" target="_blank" rel="noreferrer" style={{ color: '#FFC000', fontWeight: 'bold' }}>GotechDigi</a></p>
        <ul className="site-footer__legal">
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms of Use</a></li>
          {/* <li><a href="#">Cookie Policy</a></li> */}
        </ul>
      </div>
    </footer>
  )
}

export default Footer
