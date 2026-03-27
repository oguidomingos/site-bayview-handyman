import {
  Hammer,
  Paintbrush,
  Home,
  Wrench,
  DoorOpen,
  Droplets,
} from 'lucide-react'

interface ServiceItem {
  icon: React.ReactNode
  title: string
  description: string
}

const services: ServiceItem[] = [
  {
    icon: <Hammer className="w-6 h-6" />,
    title: 'General Home Repairs',
    description: 'Drywall patching, shelf mounting, door adjustments, trim work, and all those small fixes that make a big difference in your home.',
  },
  {
    icon: <Paintbrush className="w-6 h-6" />,
    title: 'Interior & Exterior Painting',
    description: 'Clean lines, lasting finishes. Walls, ceilings, trim, cabinets, and exterior touch-ups done with precision and care.',
  },
  {
    icon: <Home className="w-6 h-6" />,
    title: 'Flooring & Tile',
    description: 'Hardwood, laminate, vinyl, and tile installation and repair. Transform any room from the ground up.',
  },
  {
    icon: <DoorOpen className="w-6 h-6" />,
    title: 'Door & Window Repairs',
    description: 'Sticking doors, broken hardware, weatherstripping, and window repairs. Keep your home secure and energy-efficient.',
  },
  {
    icon: <Droplets className="w-6 h-6" />,
    title: 'Plumbing Fixes',
    description: 'Leaky faucets, running toilets, garbage disposals, and minor plumbing repairs. Quick fixes before they become big problems.',
  },
  {
    icon: <Wrench className="w-6 h-6" />,
    title: 'Home Maintenance',
    description: 'Seasonal upkeep, preventive repairs, gutter cleaning, and everything your home needs to stay in great shape year-round.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-dark-900/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">What We Do</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            Home Repairs Done Right
          </h2>
          <p className="mt-4 text-dark-300 max-w-2xl mx-auto">
            From quick fixes to bigger projects, Bayview Handyman handles a wide range
            of home improvement work with skill and attention to detail.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-dark-800/50 hover:bg-dark-800 border border-dark-700/50 hover:border-brand-500/30 rounded-xl p-6 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-brand-500/10 group-hover:bg-brand-500/20 rounded-lg flex items-center justify-center text-brand-400 mb-4 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-sm text-dark-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
