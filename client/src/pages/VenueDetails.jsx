import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  Users,
  MapPin,
  Check,
  ChevronLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
} from 'lucide-react'
import Button from '../components/ui/Button'
import { useAuth } from '../context/AuthContext'
import { createBooking } from '../services/bookingService'
import getErrorMessage from '../utils/getErrorMessage'
import packages from '../data/packages'
import venues from '../data/venues'
import api from '../services/api'

function VenueSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 py-32 sm:px-6 lg:px-8">
      <div className="h-8 w-40 rounded bg-brand-100" />
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="h-96 rounded-xl bg-brand-100" />
        <div className="space-y-4">
          <div className="h-8 w-2/3 rounded bg-brand-100" />
          <div className="h-4 w-full rounded bg-brand-100" />
          <div className="h-4 w-3/4 rounded bg-brand-100" />
          <div className="h-40 rounded-xl bg-brand-100" />
        </div>
      </div>
    </div>
  )
}

export default function VenueDetails() {
  const { venueId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [venue, setVenue] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)
  const [form, setForm] = useState({
    eventType: '',
    eventDate: '',
    guests: 50,
    packageId: '',
    requirements: '',
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [confirmation, setConfirmation] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  // Fetch the venue from the API by slug; fall back to mock data if offline.
  useEffect(() => {
    setLoading(true)
    setError('')
    setConfirmation(null)
    setSubmitted(false)
    const load = async () => {
      try {
        const res = await api.get(`/venues/slug/${venueId}`)
        setVenue(res.data.data)
      } catch {
        const found = venues.find((v) => v.id === venueId) || null
        setVenue(found)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [venueId])

  useEffect(() => {
    setActiveImage(0)
  }, [venueId])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.eventType || !form.eventDate) {
      setError('Please select an event type and event date.')
      return
    }
    if (!venue?._id) {
      setError('This venue is not available for online booking right now.')
      return
    }
    if (!user) {
      navigate('/login', { state: { from: { pathname: `/events/${venueId}` } } })
      return
    }

    setError('')
    setSubmitting(true)
    try {
      const res = await createBooking({
        type: 'event',
        venueId: venue._id,
        eventDate: form.eventDate,
        eventType: form.eventType,
        guests: Number(form.guests),
        packageId: form.packageId || undefined,
        requirements: form.requirements,
      })
      setConfirmation(res.data.data)
      setSubmitted(true)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <VenueSkeleton />

  if (!venue) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-32 text-center sm:px-6">
        <h1 className="font-serif text-3xl font-semibold text-brand-900">Venue not found</h1>
        <p className="mt-3 text-brand-600">The venue you are looking for does not exist.</p>
        <div className="mt-8">
          <Button to="/events">Explore Venues</Button>
        </div>
      </div>
    )
  }

  const guestOptions = Array.from({ length: venue.capacity }, (_, i) => i + 1)

  return (
    <div className="bg-white pb-20 pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/events"
          className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-900"
        >
          <ChevronLeft className="h-4 w-4" /> Back to Events
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-2">
          {/* Image gallery */}
          <div>
            <div className="overflow-hidden rounded-xl">
              <img
                src={venue.images[activeImage]}
                alt={venue.name}
                className="h-96 w-full object-cover"
              />
            </div>
            {venue.images.length > 1 && (
              <div className="mt-4 flex gap-3">
                {venue.images.map((image, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`h-20 w-24 overflow-hidden rounded-md border-2 transition ${
                      index === activeImage ? 'border-brand-700' : 'border-transparent'
                    }`}
                  >
                    <img src={image} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Venue info */}
          <div>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              {venue.category}
            </span>
            <h1 className="mt-3 font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
              {venue.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-brand-700">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-5 w-5" /> Up to {venue.capacity} guests
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-5 w-5" /> {venue.location}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-brand-600">{venue.description}</p>

            <p className="mt-5 text-lg font-semibold text-brand-800">
              ₹{venue.startingPrice.toLocaleString('en-IN')}
              <span className="text-sm font-normal text-brand-500"> onwards</span>
            </p>

            {/* Facilities */}
            <div className="mt-8">
              <h2 className="font-serif text-lg font-semibold text-brand-900">Facilities</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {venue.facilities.map((facility) => (
                  <li key={facility} className="flex items-center gap-2 text-sm text-brand-700">
                    <Check className="h-4 w-4 text-brand-500" /> {facility}
                  </li>
                ))}
              </ul>
            </div>

            {/* Event types */}
            <div className="mt-6">
              <h2 className="font-serif text-lg font-semibold text-brand-900">Suitable for</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {venue.eventTypes.map((type) => (
                  <span key={type} className="rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-700">
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Booking form */}
        <div className="mt-14 rounded-xl border border-brand-100 bg-brand-50 p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-brand-700" />
            <h2 className="font-serif text-xl font-semibold text-brand-900">
              Request a Booking
            </h2>
          </div>

          {submitted && confirmation ? (
            <div className="mt-6 rounded-lg border border-green-200 bg-green-50 p-6">
              <div className="flex items-center gap-2 text-green-700">
                <CheckCircle2 className="h-6 w-6" />
                <h3 className="font-serif text-lg font-semibold">Booking Confirmed!</h3>
              </div>
              <p className="mt-3 text-sm text-green-800">
                Your booking request has been received. Reference ID:{' '}
                <strong>{confirmation.bookingId}</strong>
              </p>
              <dl className="mt-4 grid gap-2 text-sm text-green-900 sm:grid-cols-2">
                <div>
                  <dt className="font-medium">Venue</dt>
                  <dd>{venue.name}</dd>
                </div>
                <div>
                  <dt className="font-medium">Event</dt>
                  <dd>{confirmation.eventType}</dd>
                </div>
                <div>
                  <dt className="font-medium">Date</dt>
                  <dd>{new Date(confirmation.eventDate).toLocaleDateString()}</dd>
                </div>
                <div>
                  <dt className="font-medium">Guests</dt>
                  <dd>{confirmation.guests}</dd>
                </div>
                <div>
                  <dt className="font-medium">Total (from)</dt>
                  <dd>₹{confirmation.totalPrice.toLocaleString('en-IN')}</dd>
                </div>
              </dl>
              <p className="mt-3 text-xs text-green-700">
                Status: <span className="font-semibold capitalize">{confirmation.status}</span> ·
                Your booking is saved under{' '}
                <Link to="/account" className="underline">
                  My Account
                </Link>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
              <selectField
                name="eventType"
                label="Event type"
                value={form.eventType}
                onChange={handleChange}
                options={venue.eventTypes}
                placeholder="Select event type"
              />
              <inputField name="eventDate" label="Event date" type="date" value={form.eventDate} onChange={handleChange} />
              <selectField
                name="guests"
                label="Number of guests"
                value={String(form.guests)}
                onChange={handleChange}
                options={guestOptions}
              />
              <selectField
                name="packageId"
                label="Package (optional)"
                value={form.packageId}
                onChange={handleChange}
                options={packages.map((p) => p.id)}
                placeholder="Select a package"
              />
              <label className="flex flex-col gap-1 text-sm font-medium text-brand-700 md:col-span-2">
                Additional requirements
                <textarea
                  name="requirements"
                  rows={3}
                  placeholder="Tell us about your event..."
                  value={form.requirements}
                  onChange={handleChange}
                  className="rounded-md border border-brand-200 bg-white px-3 py-2.5 text-sm text-brand-900 outline-none focus:border-brand-500"
                />
              </label>

              <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3">
                <Button type="submit" disabled={submitting} className="inline-flex items-center gap-2">
                  {submitting ? 'Booking...' : 'Submit Booking'}{' '}
                  {!submitting && <ArrowRight className="h-4 w-4" />}
                </Button>
                {!user && (
                  <span className="text-xs text-brand-500">
                    You'll be asked to log in to complete your booking.
                  </span>
                )}
              </div>
            </form>
          )}

          {error && !submitted && (
            <p className="mt-4 text-sm font-medium text-red-600">{error}</p>
          )}
        </div>
      </div>
    </div>
  )
}

function inputField({ name, label, value, onChange, ...rest }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium text-brand-700">
      {label}
      <input
        name={name}
        value={value}
        onChange={onChange}
        {...rest}
        className="rounded-md border border-brand-200 bg-white px-3 py-2.5 text-sm text-brand-900 outline-none focus:border-brand-500"
      />
    </label>
  )
}

function selectField({ name, label, value, onChange, options, placeholder }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium text-brand-700">
      {label}
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="rounded-md border border-brand-200 bg-white px-3 py-2.5 text-sm text-brand-900 outline-none focus:border-brand-500"
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}
