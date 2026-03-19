import { motion } from 'framer-motion'

const values = [
  {
    title: 'Transparent Pricing',
    desc: 'Detailed written estimates with no hidden fees. You know exactly what you\'re paying for before we break ground.',
  },
  {
    title: 'Owner on Every Job',
    desc: 'Robbie Andersen is personally present on every project — not a subcontractor crew you\'ve never met.',
  },
  {
    title: 'Quality Materials Only',
    desc: 'We source premium materials and won\'t cut corners just to protect a margin. Your home deserves better.',
  },
  {
    title: 'Respect for Your Home',
    desc: 'Jobsite kept clean daily, your time respected, and your property protected throughout every phase.',
  },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function WhyUs() {
  return (
    <section className="py-24 grid-bg border-y border-border">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: large vertical headline */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col"
        >
          <p className="section-label mb-6">Why Choose Us</p>
          <h2 className="font-playfair italic text-5xl md:text-6xl lg:text-7xl text-text-primary leading-tight">
            The<br />
            <span className="text-accent">Andersen</span><br />
            Standard
          </h2>
          <div className="mt-8 w-12 h-px bg-accent" />
          <p className="font-dm text-text-muted mt-6 max-w-sm leading-relaxed text-sm">
            We built this business on referrals. That only happens when every client becomes a raving fan.
          </p>
        </motion.div>

        {/* Right: value props */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="flex flex-col gap-8"
        >
          {values.map((v) => (
            <motion.div
              key={v.title}
              variants={itemVariants}
              className="flex gap-5"
            >
              <div className="w-0.5 bg-accent flex-shrink-0 mt-1 self-stretch" />
              <div>
                <h3 className="font-playfair text-xl text-text-primary mb-2">{v.title}</h3>
                <p className="font-dm text-sm text-text-muted leading-relaxed">{v.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
