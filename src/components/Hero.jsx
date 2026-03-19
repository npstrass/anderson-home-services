import { motion } from 'framer-motion'
import ThreeBackground from './ThreeBackground'
import { HiShieldCheck, HiStar, HiLocationMarker } from 'react-icons/hi'

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
}
const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.25, 0.1, 0.25, 1] } },
}

const badges = [
  { icon: HiShieldCheck, label: 'Licensed & Insured' },
  { icon: HiStar, label: '10+ Years Experience' },
  { icon: HiLocationMarker, label: 'McHenry & Lake County' },
]

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden grain-overlay">
      {/* Three.js canvas */}
      <ThreeBackground />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-bg/70 via-bg/40 to-bg/80 z-[2]" />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative z-[3] text-center px-6 max-w-4xl mx-auto flex flex-col items-center"
      >
        <motion.p variants={itemVariants} className="section-label mb-6">
          Richmond, IL · Est. 2014
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="font-playfair italic text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-text-primary leading-tight mb-6"
        >
          Built to Last.{' '}
          <span className="text-accent">Finished</span>{' '}
          with Pride.
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="font-dm text-lg text-text-muted max-w-xl mb-10 leading-relaxed"
        >
          Premium remodeling and repair for Richmond, IL homeowners.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-14">
          <button
            onClick={() => scrollTo('#contact')}
            className="font-dm text-sm font-medium px-8 py-3.5 bg-accent text-bg hover:bg-accent-dim transition-colors duration-200 tracking-wide"
          >
            Request Free Estimate
          </button>
          <button
            onClick={() => scrollTo('#gallery')}
            className="font-dm text-sm font-medium px-8 py-3.5 border border-text-muted text-text-primary hover:border-text-primary transition-colors duration-200 tracking-wide"
          >
            View Our Work
          </button>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 sm:gap-10"
        >
          {badges.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-text-muted">
              <Icon className="text-accent flex-shrink-0" size={16} />
              <span className="font-dm text-sm tracking-wide">{label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Bottom scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[3] flex flex-col items-center gap-2"
      >
        <span className="font-dm text-xs text-text-muted tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-accent to-transparent"
        />
      </motion.div>
    </section>
  )
}
