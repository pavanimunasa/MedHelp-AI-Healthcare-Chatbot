import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import './Stats.css'

const stats = [
  { value: 50, suffix: 'K+', label: 'Happy patients' },
  { value: 500, suffix: '+', label: 'Healthcare professionals' },
  { value: 100, suffix: 'K+', label: 'AI conversations' },
  { value: 99.9, suffix: '%', label: 'Accuracy', decimal: true },
]

function Counter({ value, suffix, decimal }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return undefined
    const duration = 1500
    const start = performance.now()
    let frame
    const update = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - (1 - progress) ** 3
      setCount(value * eased)
      if (progress < 1) frame = requestAnimationFrame(update)
    }
    frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])
  return <span ref={ref}>{decimal ? count.toFixed(1) : Math.round(count)}{suffix}</span>
}

function Stats() {
  return (
    <section className="stats-section" aria-label="MedHelp impact">
      <div className="stats-inner">
        {stats.map((stat, index) => <motion.div className="stat-item" key={stat.label} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .45, delay: index * .08 }}>
          <strong><Counter value={stat.value} suffix={stat.suffix} decimal={stat.decimal} /></strong><span>{stat.label}</span>
        </motion.div>)}
      </div>
    </section>
  )
}
export default Stats
