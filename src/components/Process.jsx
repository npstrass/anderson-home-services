import { motion } from 'framer-motion'

const steps = [
  {
    num: '01',
    title: 'Consultation',
    desc: 'We visit your home, listen to your vision, and assess the scope. No charge, no pressure — just a real conversation.',
  },
  {
    num: '02',
    title: 'Scope & Pricing',
    desc: 'You receive a detailed written proposal within the week. Clear line items, material specs, and a firm timeline.',
  },
  {
    num: '03',
    title: 'Quality Completion',
    desc: 'We build it right. You\'re updated throughout. Job isn\'t done until you\'re completely satisfied.',
  },
]

export default function Process() {
  return (
    <section id="process" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <p className="section-label mb-3">How It Works</p>
        <h2 className="font-playfair text-4xl md:text-5xl text-text-primary">
          Our <span className="italic text-accent">Process</span>
        </h2>
      </div>

      <div className="relative">
        {/* Connecting line — desktop */}
        <div className="hidden lg:block absolute top-[3.5rem] left-[calc(16.666%+2rem)] right-[calc(16.666%+2rem)] h-px bg-accent/30" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-0">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: i * 0.18, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative flex flex-col lg:items-center lg:text-center px-0 lg:px-10"
            >
              {/* Step number */}
              <span className="font-playfair text-7xl font-bold text-accent/90 leading-none mb-4 relative z-10 bg-bg lg:bg-transparent px-1">
                {step.num}
              </span>
              {/* Vertical line — mobile */}
              {i < steps.length - 1 && (
                <div className="lg:hidden absolute left-9 top-20 bottom-0 w-px bg-accent/30" />
              )}
              <h3 className="font-playfair text-2xl text-text-primary mb-3">{step.title}</h3>
              <p className="font-dm text-sm text-text-muted leading-relaxed max-w-xs">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
