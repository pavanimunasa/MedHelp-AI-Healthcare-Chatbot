
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Icon from '../Icon/Icon.jsx'
import medhelpLogo from '../../assets/medhelp-logo.png'
import './Navbar.css'

const links = [
  ['Home', '#home'],
  ['Features', '#features'],
  ['AI Chat', '#ai-chat'],
  ['Doctors', '#how-it-works'],
  ['About', '#about'],
  ['Contact', '#contact']
]

function Navbar({ lightTheme, onThemeToggle, onLoginClick }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 24)
    updateScroll()

    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  return (
    <motion.header
      className={`navbar${scrolled ? ' navbar-scrolled' : ''}`}
      initial={{ y: -70 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.55, ease: [.22, 1, .36, 1] }}
    >
      <div className="nav-inner">

        {/* MedHelp Logo */}
        <a className="brand" href="#home" aria-label="MedHelp home">
          <img src={medhelpLogo} alt="MedHelp AI Healthcare Chatbot" />
        </a>

        {/* Navigation Links */}
        <nav
          className={`nav-links${menuOpen ? ' nav-open' : ''}`}
          aria-label="Main navigation"
        >
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}

          <div className="mobile-actions">
            <button
              className="nav-login"
              type="button"
              onClick={() => {
                setMenuOpen(false)
                onLoginClick()
              }}
              aria-haspopup="dialog"
            >
              Log in
            </button>
            <a className="button nav-signup" href="#get-started">
              Sign up <Icon name="arrow" size={15} />
            </a>
          </div>
        </nav>

        {/* Right Side Actions */}
        <div className="nav-actions">

          <button
            className="theme-toggle"
            onClick={onThemeToggle}
            aria-label={`Switch to ${lightTheme ? 'dark' : 'light'} theme`}
          >
            <Icon name={lightTheme ? 'moon' : 'sun'} size={18} />
          </button>

          <button
            className="nav-login"
            type="button"
            onClick={onLoginClick}
            aria-haspopup="dialog"
          >
            Log in
          </button>

          <a className="button nav-signup" href="#get-started">
            Get started <Icon name="arrow" size={15} />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(open => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? 'plus' : 'menu'} size={21} />
          </button>

        </div>
      </div>
    </motion.header>
  )
}

export default Navbar
