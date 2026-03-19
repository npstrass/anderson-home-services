import { useState } from 'react'
import { motion } from 'framer-motion'
import { HiPhone, HiMail, HiClock } from 'react-icons/hi'

const projectTypes = [
  'Select a project type',
  'Kitchen Remodeling',
  'Bathroom Renovation',
  'Flooring & Interior Finishing',
  'Addition or Structural',
  'Exterior Work / Deck',
  'General Home Repair',
  'Other',
]

const inputClass =
  'w-full bg-surface border border-border text-text-primary font-dm text-sm px-4 py-3 focus:border-accent focus:shadow-[0_0_0_2px_rgba(200,131,42,0.15)] transition-all duration-200 outline-none placeholder:text-text-muted/50'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', type: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Placeholder submit — wire to a backend/service as needed
    setSent(true)
  }

  return (
    <section id="contact" className="py-24 bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="section-label mb-4">Get In Touch</p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl text-text-primary mb-4">
            Ready to Start Your{' '}
            <span className="italic text-accent">Project?</span>
          </h2>
          <p className="font-dm text-text-muted max-w-md mx-auto mb-10">
            Request a free in-home estimate. No pressure, no obligation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:2246409684"
              className="font-dm text-sm font-medium px-8 py-3.5 bg-accent text-bg hover:bg-accent-dim transition-colors duration-200 tracking-wide inline-flex items-center gap-2 justify-center"
            >
              <HiPhone size={16} /> Call 224-640-9684
            </a>
            <a
              href="#contact-form"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="font-dm text-sm font-medium px-8 py-3.5 border border-text-muted text-text-primary hover:border-text-primary transition-colors duration-200 tracking-wide inline-flex items-center gap-2 justify-center"
            >
              <HiMail size={16} /> Send a Message
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <div>
              <p className="font-playfair text-xl text-text-primary mb-5">Contact Info</p>
              <div className="flex flex-col gap-5">
                <a href="tel:2246409684" className="flex items-center gap-3 font-dm text-sm text-text-muted hover:text-accent transition-colors duration-200">
                  <HiPhone className="text-accent flex-shrink-0" size={16} />
                  224-640-9684
                </a>
                <a href="mailto:robbie@andersenhomeservicesllc.com" className="flex items-center gap-3 font-dm text-sm text-text-muted hover:text-accent transition-colors duration-200 break-all">
                  <HiMail className="text-accent flex-shrink-0" size={16} />
                  robbie@andersenhomeservicesllc.com
                </a>
                <div className="flex items-center gap-3 font-dm text-sm text-text-muted">
                  <HiClock className="text-accent flex-shrink-0" size={16} />
                  Mon–Sat · 8:00 AM – 6:00 PM
                </div>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <p className="font-playfair text-text-primary mb-2">Robbie Andersen</p>
              <p className="font-dm text-xs text-text-muted leading-relaxed">
                Owner &amp; Lead Craftsman<br />Richmond, IL
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            id="contact-form"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {sent ? (
              <div className="border border-accent/40 bg-accent/5 p-8 text-center flex flex-col items-center gap-3">
                <span className="font-playfair italic text-2xl text-accent">Thank you!</span>
                <p className="font-dm text-sm text-text-muted">We'll be in touch within one business day.</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    className={inputClass}
                    placeholder="Full Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                  <input
                    className={inputClass}
                    placeholder="Phone Number"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <input
                  required
                  className={inputClass}
                  placeholder="Email Address"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <select
                  className={inputClass}
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  style={{ backgroundColor: '#1A1916' }}
                >
                  {projectTypes.map((t) => (
                    <option key={t} value={t === 'Select a project type' ? '' : t}>
                      {t}
                    </option>
                  ))}
                </select>
                <textarea
                  className={`${inputClass} resize-none`}
                  rows={5}
                  placeholder="Tell us about your project..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
                <button
                  type="submit"
                  className="font-dm text-sm font-medium px-8 py-3.5 bg-accent text-bg hover:bg-accent-dim transition-colors duration-200 tracking-wide self-start"
                >
                  Send Message
                </button>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
