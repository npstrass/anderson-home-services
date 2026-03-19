import { motion } from 'framer-motion'
import { HiLocationMarker } from 'react-icons/hi'

const cities = [
  'Richmond', 'McHenry', 'Woodstock', 'Crystal Lake',
  'Fox Lake', 'Antioch', 'Grayslake', 'Waukegan',
  'Libertyville', 'Zion', 'Kenosha, WI', 'And surrounding areas',
]

export default function ServiceArea() {
  return (
    <section id="service-area" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-12">
        <p className="section-label mb-3">Where We Work</p>
        <h2 className="font-playfair text-4xl md:text-5xl text-text-primary">
          Serving <span className="italic text-accent">Your Area</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left: city list */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-dm text-text-muted mb-8 leading-relaxed">
            Andersen Home Services proudly serves homeowners throughout McHenry County,
            Lake County, and into southern Wisconsin — all within a short drive from
            our home base in Richmond, IL.
          </p>
          <ul className="grid grid-cols-2 gap-3">
            {cities.map((city) => (
              <li key={city} className="flex items-center gap-2 font-dm text-sm text-text-primary">
                <HiLocationMarker className="text-accent flex-shrink-0" size={14} />
                {city}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right: map placeholder */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="border border-accent/40 bg-surface aspect-[4/3] flex flex-col items-center justify-center text-center p-8 relative overflow-hidden"
        >
          {/* Subtle grid lines inside map */}
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="relative z-10 flex flex-col items-center gap-4">
            <HiLocationMarker className="text-accent" size={40} />
            <p className="font-playfair italic text-2xl text-text-primary">Serving McHenry</p>
            <p className="font-playfair italic text-2xl text-accent">&amp; Lake Counties</p>
            <div className="w-12 h-px bg-accent/40 mt-2" />
            <p className="font-dm text-xs text-text-muted tracking-wide">Richmond, IL · Southern Wisconsin</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
