import { HiPhone, HiMail, HiLocationMarker } from 'react-icons/hi'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Service Area', href: '#service-area' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-bg border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Logo + tagline */}
        <div className="flex flex-col gap-4">
          <div>
            <p className="font-playfair text-xl tracking-widest text-text-primary">ANDERSEN</p>
            <p className="font-dm text-xs text-text-muted tracking-wide">Home Services</p>
          </div>
          <p className="font-dm text-sm text-text-muted leading-relaxed max-w-xs">
            Built to Last. Finished with Pride.<br />
            Premium residential remodeling and repair in Richmond, IL.
          </p>
          <div className="w-10 h-px bg-accent/50 mt-2" />
        </div>

        {/* Navigation */}
        <div className="flex flex-col gap-4">
          <p className="font-dm text-xs font-semibold text-text-muted tracking-widest uppercase">Navigation</p>
          <nav className="flex flex-col gap-3">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="font-dm text-sm text-text-muted hover:text-accent transition-colors duration-200 text-left"
              >
                {l.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-4">
          <p className="font-dm text-xs font-semibold text-text-muted tracking-widest uppercase">Contact</p>
          <div className="flex flex-col gap-3">
            <a href="tel:2246409684" className="flex items-center gap-2 font-dm text-sm text-text-muted hover:text-accent transition-colors duration-200">
              <HiPhone size={14} className="text-accent flex-shrink-0" />
              224-640-9684
            </a>
            <a href="mailto:robbie@andersenhomeservicesllc.com" className="flex items-center gap-2 font-dm text-sm text-text-muted hover:text-accent transition-colors duration-200 break-all">
              <HiMail size={14} className="text-accent flex-shrink-0" />
              robbie@andersenhomeservicesllc.com
            </a>
            <div className="flex items-center gap-2 font-dm text-sm text-text-muted">
              <HiLocationMarker size={14} className="text-accent flex-shrink-0" />
              Richmond, IL
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="font-dm text-xs text-text-muted">
            © {new Date().getFullYear()} Andersen Home Services LLC · Richmond, IL
          </p>
          <p className="font-dm text-xs text-text-muted">
            Licensed &amp; Insured · McHenry &amp; Lake Counties
          </p>
        </div>
      </div>
    </footer>
  )
}
