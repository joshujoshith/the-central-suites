import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import SectionHeading from '../../components/ui/SectionHeading'
import Button from '../../components/ui/Button'

const contactItems = [
  {
    icon: MapPin,
    label: 'Address',
    value: '123 Central Avenue, City Centre, India',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 12345 67890',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'reservations@centralsuites.com',
  },
  {
    icon: Clock,
    label: 'Front Desk',
    value: 'Open 24 hours, every day',
  },
]

export default function Location() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Find Us"
          title="Visit The Central Suites"
          description="Located in the heart of the city, we are easy to reach and close to everything."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact details */}
          <div className="grid gap-6 sm:grid-cols-2">
            {contactItems.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-brand-100 bg-brand-50 p-5"
              >
                <item.icon className="h-6 w-6 text-brand-700" />
                <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-brand-500">
                  {item.label}
                </p>
                <p className="mt-1 text-sm text-brand-900">{item.value}</p>
              </div>
            ))}
            <div className="sm:col-span-2">
              <Button to="/contact" variant="primary">
                Contact Us
              </Button>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="flex min-h-72 items-center justify-center rounded-xl border border-brand-100 bg-brand-50">
            <div className="text-center">
              <MapPin className="mx-auto h-10 w-10 text-brand-300" />
              <p className="mt-3 text-sm text-brand-500">
                Interactive map will load here
              </p>
              <p className="text-xs text-brand-400">
                (Google Maps integration placeholder)
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
