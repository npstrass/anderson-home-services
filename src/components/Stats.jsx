import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

function useCountUp(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    if (typeof target === 'string') { setCount(target); return }
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [start, target, duration])
  return count
}

const stats = [
  { value: 10, suffix: '+', label: 'Years of Craftsmanship', isNum: true },
  { value: 500, suffix: '+', label: 'Projects Completed', isNum: true },
  { value: '4.9★', suffix: '', label: 'Average Rating', isNum: false },
  { value: 'Same Week', suffix: '', label: 'Estimate Turnaround', isNum: false },
]

function StatItem({ stat, inView }) {
  const count = useCountUp(stat.isNum ? stat.value : 0, 1600, inView && stat.isNum)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center text-center px-6 py-10"
    >
      <span className="font-playfair text-5xl md:text-6xl font-bold text-accent leading-none">
        {stat.isNum ? `${count}${stat.suffix}` : stat.value}
      </span>
      <span className="font-dm text-sm text-text-muted mt-3 tracking-wide">{stat.label}</span>
    </motion.div>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} className="bg-surface border-y border-border">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-border">
        {stats.map((s, i) => (
          <StatItem key={i} stat={s} inView={inView} />
        ))}
      </div>
    </section>
  )
}
