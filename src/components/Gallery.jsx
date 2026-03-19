import { motion } from 'framer-motion'

const images = [
  { src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop', alt: 'Kitchen remodel', tall: true },
  { src: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&h=600&fit=crop', alt: 'Bathroom renovation' },
  { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=900&fit=crop', alt: 'Home exterior', tall: true },
  { src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&h=600&fit=crop', alt: 'Bathroom tile work' },
  { src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop', alt: 'Living room flooring' },
  { src: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&h=600&fit=crop', alt: 'Deck construction' },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-14">
        <p className="section-label mb-3">Our Work</p>
        <h2 className="font-playfair text-4xl md:text-5xl text-text-primary">
          Real Projects.{' '}
          <span className="italic text-accent">Real Results.</span>
        </h2>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: i * 0.07 }}
            className="group relative overflow-hidden bg-surface aspect-[4/3]"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            {/* Amber overlay */}
            <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/20 transition-all duration-300 flex items-center justify-center">
              <span className="font-dm text-sm font-medium text-bg tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-accent px-4 py-2">
                View Project
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
