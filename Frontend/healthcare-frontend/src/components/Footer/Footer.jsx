import { useState } from 'react'
import Icon from '../Icon/Icon.jsx'
import './Footer.css'
import logo from "../../assets/medhelp-logo.png";
function Footer() {
  const [submitted, setSubmitted] = useState(false)
  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }
  return (
    <footer className="footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand-column">

          <a href="#home" className="footer-logo">
            <img
              src={logo}
              alt="MedHelp Logo"
              className="footer-logo-image"
            />
          </a>

          <p>
            Thoughtful technology for a more confident health journey.
          </p>

          <div className="social-links">
            <a href="#contact" aria-label="Instagram">ig</a>
            <a href="#contact" aria-label="LinkedIn">in</a>
            <a href="#contact" aria-label="X social network">𝕏</a>
          </div>

        </div>
        <div className="footer-links"><h3>Explore</h3><a href="#about">About MedHelp</a><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#ai-chat">AI assistant</a></div>
        <div className="footer-links"><h3>Resources</h3><a href="#faq">FAQs</a><a href="#testimonials">Member stories</a><a href="#contact">Privacy &amp; safety</a><a href="#contact">Help center</a></div>
        <div className="footer-newsletter"><h3>A little wellbeing in your inbox</h3><p>Get thoughtful health tips and MedHelp updates. No noise, just useful notes.</p><a className="footer-email" href="mailto:hello@medhelp.health">hello@medhelp.health</a>
          <form onSubmit={handleSubmit} className="newsletter-form"><label className="sr-only" htmlFor="newsletter-email">Your email address</label><input id="newsletter-email" type="email" placeholder="Your email address" required /><button type="submit" aria-label="Subscribe"><Icon name="arrow" size={17} /></button></form>
          {submitted && <span className="newsletter-success" role="status">Thanks for subscribing!</span>}
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} MedHelp. Made with care.</span><span className="footer-disclaimer">MedHelp is not a substitute for professional medical advice.</span><a href="#home">Back to top ↑</a></div>
    </footer>
  )
}
export default Footer
