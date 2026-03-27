import { MapPin, Clock, ThumbsUp, ShieldCheck } from 'lucide-react'

const reasons = [
  {
    icon: <MapPin className="w-7 h-7" />,
    title: 'Bay View Local',
    description:
      'Born and raised in the Bay View neighborhood. Donn knows these homes inside and out — the old craftsman bungalows, the duplexes, the character that makes this area special.',
  },
  {
    icon: <ThumbsUp className="w-7 h-7" />,
    title: 'Experienced Craftsmanship',
    description:
      'Years of hands-on experience in home repairs. Every job is done with care, precision, and pride — no shortcuts, no half measures.',
  },
  {
    icon: <ShieldCheck className="w-7 h-7" />,
    title: 'Honest & Fair Pricing',
    description:
      'No hidden fees, no surprise charges. You get a straightforward quote upfront and that is what you pay. Trust and transparency come first.',
  },
  {
    icon: <Clock className="w-7 h-7" />,
    title: 'Reliable & Responsive',
    description:
      'Shows up on time, communicates clearly, and finishes the job. Your schedule matters, and Donn respects it every single time.',
  },
]

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            Your Neighbor. Your Handyman.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="flex gap-5 bg-dark-800/50 border border-dark-700/50 rounded-xl p-6 sm:p-8"
            >
              <div className="shrink-0 w-14 h-14 bg-brand-500/10 rounded-xl flex items-center justify-center text-brand-400">
                {reason.icon}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">{reason.title}</h3>
                <p className="text-sm text-dark-400 leading-relaxed">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
