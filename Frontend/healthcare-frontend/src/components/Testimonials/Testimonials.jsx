import { motion } from 'framer-motion'
import './Testimonials.css'

const reviews = [
  { initials: 'SM', name: 'Sarah M.', role: 'Patient & parent', text: 'It helped me feel less overwhelmed when my daughter was sick. I knew what to ask our doctor and felt much more prepared.', color: 'lavender' },
  { initials: 'JD', name: 'James D.', role: 'MedHelp member', text: 'The explanations are easy to understand and never make me feel silly for asking a basic question. It’s become my first stop.', color: 'mint' },
  { initials: 'AK', name: 'Aisha K.', role: 'Wellness enthusiast', text: 'I appreciate having a calm, helpful guide available late at night. It points me in the right direction without the panic.', color: 'peach' },
  { initials: 'RT', name: 'Rohan T.', role: 'MedHelp member', text: 'The report summaries make medical language feel approachable. I can go into appointments with better questions.', color: 'blue' },
]

function Testimonials() {
  return (
    <section className="section testimonial-section" id="testimonials">
      <div className="section-inner">
        <motion.div className="section-heading" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><span className="eyebrow">A little reassurance</span><h2>Care that feels good<br />to come back to</h2><p>Real stories from people making more confident choices about their health.</p></motion.div>
        <div className="testimonial-grid">{reviews.map((review, index) => <motion.article className="testimonial-card surface-card" key={review.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }} whileHover={{ y: -5 }}>
          <div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div><p className="review-text">“{review.text}”</p>
          <div className="review-person"><div className={`review-avatar avatar-${review.color}`}>{review.initials}</div><div><strong>{review.name}</strong><small>{review.role}</small></div><span className="verified-mark" title="Verified review">✓</span></div>
        </motion.article>)}</div>
      </div>
    </section>
  )
}
export default Testimonials
