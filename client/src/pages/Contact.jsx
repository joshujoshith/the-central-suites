import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Button from '../components/ui/Button'

const headerImage =
  'https://images.unsplash.com/photo-1421812948530-1c973330e01d?auto=format&fit=crop&w=1600&q=80'

const contactItems = [
  { icon: Phone, label: 'Phone', value: '+91 12345 67890' },
  { icon: Mail, label: 'Email', value: 'reservations@centralsuites.com' },
  { icon: MapPin, label: 'Address', value: '123 Central Avenue, City Centre' },
  { icon: Clock, label: 'Front Desk', value: 'Open 24 hours' },
]

const initialForm = { name: '', email: '', phone: '', subject: '', message: '' }

const inputClass =
  'rounded-md border border-brand-200 bg-white px-3 py-2.5 text-sm text-brand-900 outline-none focus:border-brand-500'

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Name is required.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email.'
    if (!form.subject.trim()) next.subject = 'Subject is required.'
    if (!form.message.trim()) next.message = 'Message is required.'
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    setErrors({})
    setSubmitted(true)
    // Frontend-only for this phase. Enquiries will be saved to MongoDB in a later phase.
  }

  const Field = ({ name, label, type = 'text', placeholder, required }) => (
    <div>
      <label className="flex flex-col gap-1 text-sm font-medium text-brand-700">
        {label}
        <input
          type={type}
          name={name}
          value={form[name]}
          placeholder={placeholder}
          onChange={handleChange}
          className={inputClass}
        />
      </label>
      {errors[name] && <p className="mt-1 text-xs text-red-600">{errors[name]}</p>}
    </div>
  )

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="We would love to hear from you. Reach out for bookings and enquiries."
        image={headerImage}
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Contact details */}
            <div className="lg:col-span-2">
              <h2 className="font-serif text-2xl font-semibold text-brand-900">Get in touch</h2>
              <p className="mt-3 text-sm text-brand-600">
                Our team is ready to assist with reservations, events and any other
                questions you may have.
              </p>

              <div className="mt-8 space-y-5">
                {contactItems.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-wide text-brand-500">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm text-brand-900">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="mt-8 flex min-h-52 items-center justify-center rounded-xl border border-brand-100 bg-brand-50">
                <div className="text-center">
                  <MapPin className="mx-auto h-9 w-9 text-brand-300" />
                  <p className="mt-2 text-sm text-brand-500">Google Maps will load here</p>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-3">
              <div className="rounded-xl border border-brand-100 p-6 sm:p-8">
                {submitted ? (
                  <div className="py-12 text-center">
                    <p className="text-lg font-semibold text-green-700">Message sent!</p>
                    <p className="mt-2 text-sm text-brand-600">
                      Thank you for contacting The Central Suites. We will get back to you
                      shortly. (Demo - this message is not stored yet.)
                    </p>
                    <div className="mt-6">
                      <Button
                        variant="secondary"
                        onClick={() => {
                          setSubmitted(false)
                          setForm(initialForm)
                        }}
                      >
                        Send another message
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                    <Field name="name" label="Name" placeholder="Your name" />
                    <Field name="email" label="Email" type="email" placeholder="you@example.com" />
                    <Field name="phone" label="Phone (optional)" placeholder="+91..." />
                    <Field name="subject" label="Subject" placeholder="How can we help?" />

                    <div className="sm:col-span-2">
                      <label className="flex flex-col gap-1 text-sm font-medium text-brand-700">
                        Message
                        <textarea
                          name="message"
                          rows={5}
                          value={form.message}
                          placeholder="Write your message..."
                          onChange={handleChange}
                          className={inputClass}
                        />
                      </label>
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <Button type="submit">
                        Send Message <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
