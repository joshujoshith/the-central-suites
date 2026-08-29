import { Star, Quote } from 'lucide-react'
import SectionHeading from '../../components/ui/SectionHeading'
import testimonials from '../../data/testimonials'

export default function Testimonials() {
  return (
    <section className="bg-brand-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What our guests say"
          description="Real words from the guests and organizers who have stayed and celebrated with us."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={testimonial.id}
              className="flex flex-col rounded-xl border border-brand-100 bg-white p-6 shadow-sm"
            >
              <Quote className="h-8 w-8 text-brand-200" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-brand-700">
                "{testimonial.quote}"
              </blockquote>
              <div className="mt-4 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={
                      i < testimonial.rating
                        ? 'h-4 w-4 fill-amber-400 text-amber-400'
                        : 'h-4 w-4 text-brand-200'
                    }
                  />
                ))}
              </div>
              <figcaption className="mt-3">
                <p className="font-semibold text-brand-900">{testimonial.name}</p>
                <p className="text-sm text-brand-500">{testimonial.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
