import { Wrench, Phone, Mail, MapPin } from 'lucide-react'

const services = [
  'General Home Repairs',
  'Interior & Exterior Painting',
  'Flooring & Tile',
  'Door & Window Repairs',
  'Plumbing Fixes',
  'Home Maintenance',
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-dark-900 border-t border-dark-700/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2">
              <div className="w-9 h-9 bg-brand-500 rounded-lg flex items-center justify-center">
                <Wrench className="w-5 h-5 text-white" />
              </div>
              <div className="leading-tight">
                <span className="block text-sm font-bold text-white">Bayview</span>
                <span className="block text-xs text-brand-400">Handyman</span>
              </div>
            </a>
            <p className="mt-4 text-sm text-dark-400 leading-relaxed">
              Professional handyman services serving Milwaukee&apos;s Bay View
              neighborhood and surrounding areas. Quality work you can count on.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <a href="#services" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#why-us" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#about" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="text-sm text-dark-400 hover:text-brand-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:4144392315" className="flex items-center gap-2 text-sm text-dark-400 hover:text-brand-400 transition-colors">
                  <Phone className="w-4 h-4" />
                  (414) 439-2315
                </a>
              </li>
              <li>
                <a href="mailto:bayviewhandyman798@gmail.com" className="flex items-center gap-2 text-sm text-dark-400 hover:text-brand-400 transition-colors">
                  <Mail className="w-4 h-4" />
                  bayviewhandyman798@gmail.com
                </a>
              </li>
              <li>
                <div className="flex items-center gap-2 text-sm text-dark-400">
                  <MapPin className="w-4 h-4 shrink-0" />
                  Bay View, Milwaukee, WI
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-dark-700/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-dark-500">
          <p>&copy; {year} Bayview Handyman. All rights reserved.</p>
          <p>Proudly Serving Bay View, Milwaukee</p>
        </div>
      </div>
    </footer>
  )
}
