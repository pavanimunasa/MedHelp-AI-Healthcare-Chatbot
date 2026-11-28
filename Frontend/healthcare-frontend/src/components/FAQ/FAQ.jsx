import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../Icon/Icon.jsx'
import './FAQ.css'

const questions = [
  ['Is my data secure?', 'We take privacy seriously and design MedHelp with safeguards to protect your information. Review our privacy policy for details about how information is handled.'],
  ['Can AI replace doctors?', 'No. MedHelp is designed to support—not replace—medical professionals. It can help you understand health topics and prepare for a conversation with your clinician.'],
  ['Is MedHelp free?', 'You can explore the MedHelp experience at no cost. Any future paid features will be clearly explained before you choose to use them.'],
  ['How accurate is the AI?', 'AI can make mistakes and cannot diagnose conditions. We aim to provide careful, helpful information, but you should always confirm personal medical decisions with a qualified professional.'],
  ['Can I upload medical reports?', 'MedHelp is designed to help make health information easier to understand. Report-upload functionality depends on the product experience available to you.'],
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)
  return (
    <section className="section faq-section" id="faq">
      <div className="section-inner faq-layout">
        <div className="faq-intro"><span className="eyebrow">Good to know</span><h2>Questions,<br />answered.</h2><p>We believe health technology should be clear and honest. Here are a few things people often ask.</p><a href="#contact" className="text-link">Still have questions? Get in touch <Icon name="arrow" size={15} /></a></div>
        <div className="faq-list">{questions.map(([question, answer], index) => <div className={`faq-item${openIndex === index ? ' faq-open' : ''}`} key={question}>
          <button className="faq-question" onClick={() => setOpenIndex(openIndex === index ? -1 : index)} aria-expanded={openIndex === index}><span>{question}</span><span className="faq-toggle"><Icon name="plus" size={15} /></span></button>
          <AnimatePresence initial={false}>{openIndex === index && <motion.div className="faq-answer" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .24 }}><p>{answer}</p></motion.div>}</AnimatePresence>
        </div>)}</div>
      </div>
    </section>
  )
}
export default FAQ
