import { motion } from 'framer-motion'
import Icon from '../Icon/Icon.jsx'
import './HowItWorks.css'

const steps = [
  { number: '01', title: 'Tell us what’s going on', text: 'Describe how you feel in your own words. No medical jargon needed.', icon: 'message' },
  { number: '02', title: 'Get thoughtful analysis', text: 'Our AI looks at the details and helps you understand possible explanations.', icon: 'spark' },
  { number: '03', title: 'Find your next step', text: 'Receive personalized guidance and know when to connect with a clinician.', icon: 'heart' },
]

function HowItWorks() {
  return (
    <section className="section how-section" id="how-it-works">
      <div className="section-inner">
        <motion.div className="section-heading" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><span className="eyebrow">Care, made clearer</span><h2>A little clarity goes<br />a long way</h2><p>From your first question to a confident next step, we make the journey feel simple.</p></motion.div>
        <div className="steps-grid">{steps.map((step, index) => <motion.article className="step-card" key={step.number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .12 }}>
          <div className="step-top"><span className="step-number">{step.number}</span><span className={`step-icon step-icon-${index}`}><Icon name={step.icon} size={19} /></span></div>
          <h3>{step.title}</h3><p>{step.text}</p>
          {index < steps.length - 1 && <span className="step-connector" aria-hidden="true">→</span>}
        </motion.article>)}</div>
        <p className="care-note"><Icon name="shield" size={16} /> MedHelp supports your decisions. It does not replace professional medical advice.</p>
      </div>
    </section>
  )
}
export default HowItWorks
