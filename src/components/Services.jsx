import { motion } from 'framer-motion'
import {
  MdKitchen,
  MdBathtub,
  MdLayers,
  MdAddHomeWork,
  MdDeck,
  MdHandyman,
} from 'react-icons/md'

const services = [
  {
    icon: MdKitchen,
    name: 'Kitchen Remodeling',
    desc: 'Custom cabinetry, countertops, and full kitchen transformations built to your vision.',
  },
  {
    icon: MdBathtub,
    name: 'Bathroom Renovations',
    desc: 'Tile work, fixtures, vanities, and walk-in showers crafted with precision.',
  },
  {
    icon: MdLayers,
    name: 'Flooring & Interior Finishing',
    desc: 'Hardwood, LVP, tile, and trim work that elevates every room in your home.',
  },
  {
    icon: MdAddHomeWork,
    name: 'Additions & Structural',
    desc: 'Room additions and structural improvements that expand your living space.',
  },
  {
    icon: MdDeck,
    name: 'Exterior Work & Decks',
    desc: 'Custom decks, siding, and exterior projects designed for the midwest climate.',
  },
  {
    icon: MdHandyman,
    name: 'General Home Repairs',
    desc: 'Reliable, skilled repairs for everything your home needs — done right the first time.',
  },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-14">
        <p className="section-label mb-3">What We Do</p>
        <h2 className="font-playfair text-4xl md:text-5xl text-text-primary">
          Every Room.{' '}
          <span className="italic text-accent">Every Project.</span>
        </h2>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {services.map((s) => (
          <motion.div
            key={s.name}
            variants={cardVariants}
            className="group relative bg-surface border border-border p-8 flex flex-col gap-4
              hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[0_0_24px_rgba(200,131,42,0.12)]
              transition-all duration-300 cursor-default"
          >
            <s.icon className="text-accent" size={28} />
            <h3 className="font-playfair text-xl text-text-primary">{s.name}</h3>
            <p className="font-dm text-sm text-text-muted leading-relaxed flex-1">{s.desc}</p>

            {/* Animated amber bottom border */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute bottom-0 left-0 right-0 h-px bg-accent origin-left"
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
