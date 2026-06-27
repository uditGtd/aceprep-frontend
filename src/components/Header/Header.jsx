import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../../assets/logo-1.png'
import './Header.css'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  {
    label: 'Assessments',
    hasDropdown: true,
    children: [
      { label: 'Class 9', to: '/assessments?class=9' },
      { label: 'Class 10', to: '/assessments?class=10' },
    ],
  },
  {
    label: 'Pages',
    hasDropdown: true,
    children: [
      { label: 'Blog', to: '/blogs' },
      { label: 'Pricing', to: '/prices' },
      { label: 'FAQs', to: '/faqs' },
      { label: 'Contact Us', to: '/contact-us' },
    ],
  },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null)
  const drawerRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
    setOpenDropdown(null)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const handler = (e) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [menuOpen])

  const toggleDropdown = (label) => {
    setOpenDropdown((prev) => (prev === label ? null : label))
  }

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="site-header__logo">
            <img src={logo} alt="Ace Prep" className="site-header__logo-img" />
          </Link>

          {/* Desktop nav */}
          <nav className="site-header__nav">
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.label} className={link.children ? 'site-header__nav-item has-dropdown' : ''}>
                  {link.to ? (
                    <Link to={link.to}>{link.label}</Link>
                  ) : (
                    <a href="#">
                      {link.label}
                      {link.hasDropdown && <span className="site-header__caret" />}
                    </a>
                  )}
                  {link.children && (
                    <ul className="site-header__submenu">
                      {link.children.map((child) => (
                        <li key={child.label}>
                          <Link to={child.to}>{child.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <Link to="/contact-us" className="btn btn--outline">Get in Touch</Link>
            <Link to="/login" className="btn btn--primary">Sign In</Link>

            <button
              className={`site-header__hamburger${menuOpen ? ' is-open' : ''}`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* Backdrop */}
      <div
        className={`mobile-nav__backdrop${menuOpen ? ' is-visible' : ''}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Drawer */}
      <div className={`mobile-nav${menuOpen ? ' is-open' : ''}`} ref={drawerRef}>
        <div className="mobile-nav__header">
          <Link to="/" className="site-header__logo">
            <img src={logo} alt="Ace Prep" className="site-header__logo-img" />
          </Link>
          <button
            className="mobile-nav__close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <nav className="mobile-nav__nav">
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                {link.to ? (
                  <Link to={link.to} className="mobile-nav__link">{link.label}</Link>
                ) : (
                  <>
                    <button
                      className={`mobile-nav__link mobile-nav__link--dropdown${openDropdown === link.label ? ' is-open' : ''}`}
                      onClick={() => toggleDropdown(link.label)}
                    >
                      {link.label}
                      <span className={`mobile-nav__chevron${openDropdown === link.label ? ' is-open' : ''}`} />
                    </button>
                    {openDropdown === link.label && (
                      <ul className="mobile-nav__sub">
                        {link.children.map((child) => (
                          <li key={child.label}>
                            <Link to={child.to} className="mobile-nav__sublink">{child.label}</Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-nav__footer">
          <Link to="/contact-us" className="btn btn--outline" style={{ width: '100%', justifyContent: 'center' }}>
            Get in Touch
          </Link>
          <Link to="/login" className="btn btn--primary" style={{ width: '100%', justifyContent: 'center' }}>
            Sign In
          </Link>
        </div>
      </div>
    </>
  )
}

export default Header
