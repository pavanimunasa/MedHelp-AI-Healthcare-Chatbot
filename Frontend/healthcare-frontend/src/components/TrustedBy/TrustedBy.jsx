import { motion } from 'framer-motion'
import './TrustedBy.css'

const hospitals = ['Apollo Hospitals', 'Yashoda Hospitals', 'CARE Hospitals', 'AIG Hospitals', 'KIMS Hospitals', "Rainbow Children's", 'Medicover', 'Continental Hospitals', 'Narayana Health', 'Fortis Healthcare', 'Max Healthcare', 'Manipal Hospitals']
const technology = ['Google', 'Microsoft', 'OpenAI', 'NVIDIA', 'Amazon Web Services', 'Oracle Health', 'IBM', 'Philips Healthcare', 'Siemens Healthineers', 'GE HealthCare', 'Intel', 'Cisco']

function LogoRow({ items, reverse = false }) {
  const loopItems = [...items, ...items]
  return (
    <div className={`marquee${reverse ? ' marquee-reverse' : ''}`} aria-label={items.join(', ')}>
      <div className="marquee-track">
        {loopItems.map((name, index) => <div className="partner-card" key={`${name}-${index}`} aria-hidden={index >= items.length}><span className="partner-monogram">{name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}</span><span>{name}</span></div>)}
      </div>
    </div>
  )
}

function TrustedBy() {
  return (
    <section className="trusted-section">
      <motion.div className="section-heading trusted-heading" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .5 }} transition={{ duration: .55 }}>
        <span className="eyebrow">A better kind of care</span>
        <h2>Trusted by leading hospitals<br className="desktop-break" /> &amp; technology partners</h2>
        <p>Powering the future of AI-driven healthcare with trusted hospitals and world-class technology companies.</p>
      </motion.div>
      <div className="logo-marquees"><LogoRow items={hospitals} /><LogoRow items={technology} reverse /></div>
    </section>
  )
}
export default TrustedBy
