import { motion } from 'framer-motion'
import Icon from '../Icon/Icon.jsx'
import './WhyMedHelp.css'

const reasons = [
  ['clock', 'Around-the-clock support', 'A helpful place to turn to, whenever a health question comes up.'],
  ['spark', 'Fast, thoughtful responses', 'Get clear information without the wait or the overwhelm.'],
  ['shield', 'Privacy-minded by design', 'Your wellbeing deserves a considerate and secure experience.'],
  ['check', 'Guidance you can trust', 'Evidence-informed insights that encourage informed conversations.'],
  ['calendar', 'Care that fits your life', 'Make it easier to find care and prepare for your next visit.'],
  ['heart', 'Made for you', 'Personalized health insights that meet you where you are.'],
  ['report', 'Complex, made clear', 'Understand medical information with plain-language summaries.'],
]

function WhyMedHelp() {
  return (
    <section className="section why-section" id="about">
      <div className="section-inner">
        <motion.div className="section-heading" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><span className="eyebrow">The MedHelp difference</span><h2>More understanding.<br />Less uncertainty.</h2><p>We bring a thoughtful blend of technology and care to everyday health decisions.</p></motion.div>
        <div className="why-grid">{reasons.map(([icon, title, copy], index) => <motion.article className="why-card surface-card" key={title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (index % 4) * .06 }} whileHover={{ y: -4 }}>
          <div className={`why-icon why-icon-${index % 4}`}><Icon name={icon} size={18} /></div><div><h3>{title}</h3><p>{copy}</p></div>
        </motion.article>)}</div>
      </div>
    </section>
  )
}
export default WhyMedHelp
