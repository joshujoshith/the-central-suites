import { Link } from 'react-router-dom'
import { Award, ShieldCheck, ConciergeBell } from 'lucide-react'
import SectionHeading from '../../components/ui/SectionHeading'
import Button from '../../components/ui/Button'

const highlights = [
  {
    icon: ConciergeBell,
    title: 'Personalised Service',
    text: 'Our dedicated team attends to every detail, from arrival to departure.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Comfortable',
    text: 'Modern amenities and round-the-clock support for a worry-free stay.',
  },
  {
    icon: Award,
    title: 'Refined Hospitality',
    text: 'A commitment to elegance and excellence in everything we offer.',
  },
]

export default function AboutHighlight() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <img
              src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80"
              alt="The Central Suites lounge"
              className="h-96 w-full rounded-xl object-cover shadow-lg"
              loading="lazy"
            />
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="About The Central Suites"
              title="Where comfort meets celebration"
            />
            <p className="-mt-4 text-base leading-relaxed text-brand-600">
              The Central Suites brings together the warmth of a boutique hotel and
              the grandeur of a premier event venue. Whether you are here for a
              business stay, a family getaway, or a once-in-a-lifetime celebration,
              we craft every experience with care.
            </p>

            <div className="mt-8 space-y-6">
              {highlights.map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                    <item.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-brand-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-brand-600">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button to="/about" variant="secondary">
                Learn More About Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
