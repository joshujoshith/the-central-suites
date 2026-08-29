import { Check, ClipboardList } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import SectionHeading from '../components/ui/SectionHeading'

const headerImage =
  'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1600&q=80'

const facilities = [
  'Luxury Rooms & Suites',
  'Banquet & Event Halls',
  'In-house Restaurant',
  'Conference Facilities',
  'Event Catering',
  '24/7 Front Desk',
  'High-speed Wi-Fi',
  'Secure Parking',
]

export default function About() {
  return (
    <>
      <PageHeader
        title="About The Central Suites"
        subtitle="Hospitality crafted around comfort and celebration."
        image={headerImage}
      />

      {/* Introduction */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                align="left"
                eyebrow="Our Story"
                title="A place built for stays and celebrations"
              />
              <p className="-mt-4 space-y-4 text-base leading-relaxed text-brand-600">
                <span className="block">
                  The Central Suites is a premium hotel and event venue designed to
                  combine the warmth of personal hospitality with the elegance of a
                  grand space.
                </span>
                <span className="block">
                  Whether you are travelling for business, spending a holiday with
                  family, or celebrating a milestone, our goal is the same — to make
                  every moment comfortable, effortless and memorable.
                </span>
                <span className="block text-sm text-brand-500 italic">
                  Note: This is demonstration content. Real hotel details can be
                  updated through the admin dashboard in later phases.
                </span>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=600&q=80"
                alt="Hotel lobby"
                className="h-64 w-full rounded-xl object-cover"
                loading="lazy"
              />
              <img
                src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=600&q=80"
                alt="Event hall"
                className="mt-8 h-64 w-full rounded-xl object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="bg-brand-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Facilities"
            title="Everything you need, in one place"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((facility) => (
              <div
                key={facility}
                className="flex items-center gap-3 rounded-xl border border-brand-100 bg-white p-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                  <Check className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium text-brand-900">{facility}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & approach */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2">
            <div className="rounded-xl border border-brand-100 bg-white p-8">
              <ClipboardList className="h-8 w-8 text-brand-700" />
              <h3 className="mt-4 font-serif text-2xl font-semibold text-brand-900">Our Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-600">
                To deliver genuine, high-quality hospitality where every guest feels
                valued — and every event is celebrated as though it were our own.
              </p>
            </div>
            <div className="rounded-xl border border-brand-100 bg-white p-8">
              <Check className="h-8 w-8 text-brand-700" />
              <h3 className="mt-4 font-serif text-2xl font-semibold text-brand-900">
                Our Approach
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-600">
                We combine modern amenities with attentive, personal service — and we
                tailor every stay and event to the needs of our guests.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
