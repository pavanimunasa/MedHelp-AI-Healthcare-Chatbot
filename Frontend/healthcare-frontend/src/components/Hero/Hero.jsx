import { motion } from 'framer-motion'
import Icon from '../Icon/Icon.jsx'
import doctorImage from "../../assets/doctor.png";
import './Hero.css'

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .12 }}>
          <div className="hero-kicker"><span className="live-dot" /> YOUR HEALTH, IN BETTER HANDS</div>
          <h1>Healthcare that<br />thinks <span>with you.</span></h1>
          <p className="hero-description">Meet your intelligent health companion. Get thoughtful guidance, understand your symptoms, and feel more confident about your next step.</p>
          <div className="hero-buttons"><a className="button" href="#get-started">Get started <Icon name="arrow" size={16} /></a><a className="button button-secondary" href="#features"><span className="play-icon">▶</span> Explore features</a></div>
          <div className="hero-social-proof"><div className="avatar-stack"><span>AK</span><span>MR</span><span>PS</span><span>+</span></div><div><div className="proof-stars">★★★★★</div><small>Trusted by <strong>50,000+</strong> people</small></div></div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94, y: 15 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .9, delay: .22, ease: [.2,.7,.2,1] }}>
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-glow" />
          <div className="doctor-art">
    <div className="doctor-backlight"></div>
        <img
            src={doctorImage}
            alt="AI Doctor"
            className="doctor-image"
        />
    </div>
          <motion.div className="floating-card insight-card" animate={{ y: [0,-9,0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}><div className="float-icon"><Icon name="pulse" size={18} /></div><div><strong>Health insights</strong><small>Personalized for you</small></div><span className="insight-spark">↗</span></motion.div>
          <motion.div className="floating-card status-card" animate={{ y: [0,8,0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: .3 }}><span className="status-check"><Icon name="check" size={15} /></span><div><strong>Always here for you</strong><small>AI care, 24 hours a day</small></div></motion.div>
          <div className="hero-caption"><span className="caption-dot" /> Your wellbeing, understood</div>
        </motion.div>
      </div>
      <div className="hero-bottom-line"><span>PERSONALIZED CARE</span><span>·</span><span>THOUGHTFUL GUIDANCE</span><span>·</span><span>ALWAYS AVAILABLE</span></div>
    </section>
  )
}
export default Hero
