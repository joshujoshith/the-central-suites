import {
  BedDouble,
  UtensilsCrossed,
  Wifi,
  ShieldCheck,
  Clock,
  HandHeart,
} from 'lucide-react'
import SectionHeading from '../../components/ui/SectionHeading'

const reasons = [
  {
    icon: BedDouble,
    title: 'Premium Comfort',
    text: 'Thoughtfully furnished rooms with plush bedding and quality amenities.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Dining & Catering',
    text: 'In-house restaurant and event catering for every taste and occasion.',
  },
  {
    icon: Wifi,
    title: 'High-speed Connectivity',
    text: 'Reliable Wi-Fi and modern facilities for work and leisure alike.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety First',
    text: 'Secure premises with trained staff and round-the-clock assistance.',
  },
  {
    icon: Clock,
    title: '24/7 Service',
    text: 'Front desk and support available any time, day or night.',
  },
  {
    icon: HandHeart,
    title: 'Warm Hospitality',
    text: 'A dedicated team that goes the extra mile for every guest.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="A stay you can trust"
          description="Everything you need for a seamless stay and a memorable event, all under one roof."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="rounded-xl border border-brand-100 bg-white p-6 transition hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <reason.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-serif text-lg font-semibold text-brand-900">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-600">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
