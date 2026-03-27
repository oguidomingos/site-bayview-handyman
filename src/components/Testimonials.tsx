import { Star, Quote } from 'lucide-react'

interface Testimonial {
  name: string
  text: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah M.',
    text: 'Donn fixed our kitchen faucet and patched up some drywall damage in the same visit. He was on time, fair on price, and the work was top-notch. So glad to have a reliable handyman right here in Bay View!',
    rating: 5,
  },
  {
    name: 'Tom & Karen R.',
    text: 'We had Donn replace some old flooring and paint our living room. He treated our home like it was his own. The attention to detail was impressive — highly recommend to anyone in the neighborhood.',
    rating: 5,
  },
  {
    name: 'Miguel P.',
    text: 'Called Donn for a stuck door and some window weatherstripping before winter. He came out the next day and knocked it out quickly. Great guy, great work, great prices. Will call again for sure.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="reviews" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <span className="text-brand-400 text-sm font-semibold uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            What the Neighbors Say
          </h2>
          <p className="mt-4 text-dark-300">
            Bay View homeowners trust Bayview Handyman for quality work and honest service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((review) => (
            <div
              key={review.name}
              className="bg-dark-800/50 border border-dark-700/50 rounded-xl p-6 sm:p-8 flex flex-col"
            >
              <Quote className="w-8 h-8 text-brand-500/30 mb-4" />
              <p className="text-dark-300 leading-relaxed flex-1">{review.text}</p>
              <div className="mt-6 pt-4 border-t border-dark-700/50 flex items-center justify-between">
                <span className="font-semibold text-white">{review.name}</span>
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-400 text-brand-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
