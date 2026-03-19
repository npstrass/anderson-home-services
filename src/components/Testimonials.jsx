import { motion } from 'framer-motion'

const reviews = [
  {
    stars: 5,
    quote:
      'Robbie and his team did an amazing job on our kitchen. Very professional, on time, and the quality of work exceeded our expectations. Would highly recommend to anyone looking for a reliable contractor.',
    name: 'Bob A.',
    service: 'Kitchen Remodel',
  },
  {
    stars: 5,
    quote:
      'We had our master bathroom completely renovated and couldn\'t be happier. Robbie was transparent about costs from day one and the craftsmanship is outstanding. The tile work alone is worth every penny.',
    name: 'Sarah M.',
    service: 'Bathroom Renovation',
  },
  {
    stars: 5,
    quote:
      'Andersen Home Services built us a beautiful deck this past spring. They were clean, respectful of our yard, and finished ahead of schedule. We\'ve already referred them to three neighbors.',
    name: 'Jim & Kathy T.',
    service: 'Deck Construction',
  },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Testimonials() {
  return (
    <section className="py-24 bg-surface border-y border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14 text-center">
          <p className="section-label mb-3">Client Stories</p>
          <h2 className="font-playfair text-4xl md:text-5xl text-text-primary">
            What Homeowners{' '}
            <span className="italic text-accent">Are Saying</span>
          </h2>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="bg-bg border border-border p-8 flex flex-col gap-5 hover:border-accent/30 transition-colors duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: r.stars }).map((_, j) => (
                  <span key={j} className="text-accent text-base">★</span>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-playfair italic text-text-primary text-base leading-relaxed flex-1">
                "{r.quote}"
              </blockquote>

              {/* Attribution */}
              <div className="border-t border-border pt-5">
                <p className="font-dm font-semibold text-sm text-text-primary">{r.name}</p>
                <p className="font-dm text-xs text-text-muted mt-0.5">{r.service}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
