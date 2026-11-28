import { motion } from 'framer-motion'
import Icon from '../Icon/Icon.jsx'
import './Features.css'

const features = [
  ['message', 'AI chat assistant', 'Ask health questions in everyday language and get clear, considerate guidance.'],
  ['pulse', 'Symptom checker', 'Make sense of what you are feeling and find helpful next steps.'],
  ['pill', 'Medicine information', 'Explore easy-to-understand information about medicines and common treatments.'],
  ['doctor', 'Doctor finder', 'Discover care options and clinicians that match your needs.'],
  ['calendar', 'Appointment booking', 'Plan your next visit with a simple, organized booking experience.'],
  ['report', 'Medical reports', 'Turn complex health documents into clear, useful takeaways.'],
  ['grid', 'Health dashboard', 'Keep your health journey, milestones, and notes in one calm space.'],
  ['alert', 'Emergency guidance', 'Get clear direction to seek urgent professional help when it matters.'],
]

function Features() {
  return (
    <section className="section features-section" id="features">
      <div className="section-inner">
        <motion.div className="section-heading" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .5 }}>
          <span className="eyebrow">Thoughtful by design</span><h2>Everything you need to<br />feel better informed</h2><p>Support for the questions, decisions, and little moments that make up your health journey.</p>
        </motion.div>
        <div className="feature-grid">{features.map(([icon, title, copy], index) => <motion.article className="feature-card surface-card" key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .42, delay: (index % 4) * .06 }} whileHover={{ y: -5 }}>
          <span className={`feature-icon feature-icon-${index % 4}`}><Icon name={icon} size={20} /></span><h3>{title}</h3><p>{copy}</p><a href={title === 'AI chat assistant' ? '#ai-chat' : '#how-it-works'} aria-label={`Learn about ${title}`}><Icon name="arrow" size={16} /></a>
        </motion.article>)}</div>
      </div>
    </section>
  )
}
export default Features
