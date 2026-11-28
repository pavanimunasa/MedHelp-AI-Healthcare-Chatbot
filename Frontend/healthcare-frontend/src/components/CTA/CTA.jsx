import { motion } from 'framer-motion'
import Icon from '../Icon/Icon.jsx'
import './CTA.css'

function CTA() {
  return (
    <section className="cta-section" id="get-started">
      <motion.div className="cta-panel" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .55 }}>
        <div className="cta-glow" /><div className="cta-content"><span className="eyebrow">Your next step starts here</span><h2>Start your healthcare<br />journey with MedHelp today.</h2><p>Feel more confident, one thoughtful conversation at a time.</p><div className="cta-buttons"><a className="button" href="#ai-chat">Get started <Icon name="arrow" size={16} /></a><a className="button button-secondary" href="#contact">Create account</a></div></div>
        <div className="cta-orb" aria-hidden="true"><div className="cta-orb-inner"><Icon name="heart" size={38} /></div></div>
      </motion.div>
    </section>
  )
}
export default CTA
