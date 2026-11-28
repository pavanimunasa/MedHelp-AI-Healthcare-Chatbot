import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from '../Icon/Icon.jsx'
import './ChatPreview.css'

function ChatPreview() {
  const [replyVisible, setReplyVisible] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setReplyVisible(true), 1100)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <section className="section chat-section" id="ai-chat">
      <div className="section-inner chat-layout">
        <motion.div className="chat-copy" initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: .55 }}>
          <span className="eyebrow">A calmer conversation</span><h2>Support that<br />starts by listening.</h2><p>Share what’s on your mind and receive a thoughtful response in seconds. No judgment, no complicated language—just a helpful place to start.</p>
          <ul className="chat-points"><li><Icon name="check" size={15} /> Speak naturally, ask anything</li><li><Icon name="check" size={15} /> Clear, considered suggestions</li><li><Icon name="check" size={15} /> Available whenever you need</li></ul>
          <a className="text-link" href="#get-started">Meet your AI companion <Icon name="arrow" size={16} /></a>
        </motion.div>
        <motion.div className="chat-window surface-card" initial={{ opacity: 0, y: 22, rotate: 1 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ duration: .65 }}>
          <div className="chat-window-head"><div className="chat-assistant-mark"><Icon name="spark" size={17} /></div><div><strong>MedHelp AI</strong><small><span className="online-dot" /> Here to help</small></div><button className="chat-more" aria-label="More chat options">···</button></div>
          <div className="chat-date">TODAY, 9:41 AM</div>
          <div className="chat-message user-message"><span>I have a sore throat and fever.</span><small>9:41 AM</small></div>
          <div className="assistant-message"><div className="assistant-avatar"><Icon name="heartSmall" size={14} /></div><div className="assistant-content"><strong>MedHelp AI</strong>
            <AnimatePresence mode="wait" initial={false}>
              {replyVisible ? <motion.div key="reply" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .35 }}><p>I'm sorry you’re feeling unwell. A sore throat and fever can have several causes, including a viral infection or seasonal flu.</p><p>Try to rest and stay hydrated. If your symptoms persist or worsen, consider speaking with a healthcare professional.</p><small>9:41 AM <span className="response-check">✓✓</span></small></motion.div> : <motion.div className="typing-indicator" key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} aria-label="MedHelp AI is typing"><span /><span /><span /></motion.div>}
            </AnimatePresence>
          </div></div>
          <div className="suggestion-row"><span>What can help soothe my throat?</span><span>When should I see a doctor?</span></div>
          <div className="chat-input"><span>Ask anything about your health...</span><button aria-label="Send message"><Icon name="send" size={15} /></button></div>
          <div className="chat-disclaimer">MedHelp AI is not a substitute for professional medical advice.</div>
        </motion.div>
      </div>
    </section>
  )
}
export default ChatPreview
