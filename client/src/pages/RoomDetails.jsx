import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  Users,
  BedDouble,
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
import rooms from '../data/rooms'
import api from '../services/api'

// Small loading state while a room is resolved.
function RoomSkeleton() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 py-32 sm:px-6 lg:px-8">
      <div className="h-8 w-40 rounded bg-brand-100" />
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="h-96 rounded-xl bg-brand-100" />
        <div className="space-y-4">
          <div className="h-8 w-2/3 rounded bg-brand-100" />
          <div className="h-4 w-full rounded bg-brand-100" />
          <div className="h-4 w-full rounded bg-brand-100" />
          <div className="h-4 w-3/4 rounded bg-brand-100" />
          <div className="h-40 rounded-xl bg-brand-100" />
        </div>
      </div>
    </div>
  )
}

export default function RoomDetails() {
  const { roomId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [room, setRoom] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)
  const [form, setForm] = useState({ checkIn: '', checkOut: '', guests: 2 })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [confirmation, setConfirmation] = useState(null)

  // Fetch the room from the API by slug; fall back to mock data if offline.
  useEffect(() => {
    setLoading(true)
    setError('')
    setConfirmation(null)
    const load = async () => {
      try {
        const res = await api.get(`/rooms/slug/${roomId}`)
        setRoom(res.data.data)
      } catch {
        const found = rooms.find((r) => r.id === roomId) || null
        setRoom(found)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [roomId])

  useEffect(() => {
    setActiveImage(0)
  }, [roomId])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.checkIn || !form.checkOut) {
      setError('Please select both check-in and check-out dates.')
      return
    }
    if (new Date(form.checkOut) <= new Date(form.checkIn)) {
      setError('Check-out date must be after the check-in date.')
      return
    }
    if (!room?._id) {
      setError('Room is not available for online booking right now.')
      return
    }
    if (!user) {
      navigate('/login', { state: { from: { pathname: `/rooms/${roomId}`, state: form } } })
      return
    }

    setError('')
    setSubmitting(true)
    try {
      const res = await createBooking({
        type: 'room',
        roomId: room._id,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        guests: form.guests,
      })
      setConfirmation(res.data.data)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <RoomSkeleton />

  if (!room) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-32 text-center sm:px-6">
        <h1 className="font-serif text-3xl font-semibold text-brand-900">Room not found</h1>
        <p className="mt-3 text-brand-600">
          The room you are looking for does not exist or is no longer available.
        </p>
        <div className="mt-8">
          <Button to="/rooms">Browse All Rooms</Button>
        </div>
      </div>
    )
  }

  const nights = form.checkIn && form.checkOut
    ? Math.max(0, (new Date(form.checkOut) - new Date(form.checkIn)) / 86400000)
    : 0
  const total = nights * room.price

  return (
    <div className="bg-white pb-20 pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/rooms"
          className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-900"
        >
          <ChevronLeft className="h-4 w-4" /> Back to Rooms
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-2">
          {/* Image gallery */}
          <div>
            <div className="overflow-hidden rounded-xl">
              <img
                src={room.images[activeImage]}
                alt={room.name}
                className="h-96 w-full object-cover"
              />
            </div>
            {room.images.length > 1 && (
              <div className="mt-4 flex gap-3">
                {room.images.map((image, index) => (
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

          {/* Room info */}
          <div>
            <h1 className="font-serif text-3xl font-semibold text-brand-900 sm:text-4xl">
              {room.name}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-brand-700">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-5 w-5" /> Up to {room.capacity} guests
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BedDouble className="h-5 w-5" /> {room.bedType}
              </span>
              <span>{room.size}</span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-brand-600">{room.description}</p>

            <div className="mt-5 flex items-center gap-3 text-lg font-semibold text-brand-800">
              ₹{room.price.toLocaleString('en-IN')}
              <span className="text-sm font-normal text-brand-500"> per night</span>
              {room.available ? (
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  Available
                </span>
              ) : (
                <span className="rounded-full bg-gray-200 px-3 py-1 text-xs font-semibold text-gray-600">
                  Unavailable
                </span>
              )}
            </div>

            {/* Amenities */}
            <div className="mt-8">
              <h2 className="font-serif text-lg font-semibold text-brand-900">Amenities</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {room.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-center gap-2 text-sm text-brand-700">
                    <Check className="h-4 w-4 text-brand-500" /> {amenity}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Booking form */}
        <div className="mt-14 rounded-xl border border-brand-100 bg-brand-50 p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-brand-700" />
            <h2 className="font-serif text-xl font-semibold text-brand-900">Book this room</h2>
          </div>

          {confirmation ? (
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
                  <dt className="font-medium">Room</dt>
                  <dd>{room.name}</dd>
                </div>
                <div>
                  <dt className="font-medium">Dates</dt>
                  <dd>
                    {new Date(confirmation.checkIn).toLocaleDateString()} →{' '}
                    {new Date(confirmation.checkOut).toLocaleDateString()} ({confirmation.nights}{' '}
                    nights)
                  </dd>
                </div>
                <div>
                  <dt className="font-medium">Guests</dt>
                  <dd>{confirmation.guests}</dd>
                </div>
                <div>
                  <dt className="font-medium">Total</dt>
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
            <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-4">
              <label className="flex flex-col gap-1 text-sm font-medium text-brand-700">
                Check-in
                <input
                  type="date"
                  value={form.checkIn}
                  onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                  className="rounded-md border border-brand-200 bg-white px-3 py-2.5 text-sm text-brand-900 outline-none focus:border-brand-500"
                />
              </label>

              <label className="flex flex-col gap-1 text-sm font-medium text-brand-700">
                Check-out
                <input
                  type="date"
                  value={form.checkOut}
                  onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
                  className="rounded-md border border-brand-200 bg-white px-3 py-2.5 text-sm text-brand-900 outline-none focus:border-brand-500"
                />
              </label>

              <label className="flex flex-col gap-1 text-sm font-medium text-brand-700">
                Guests
                <select
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
                  className="rounded-md border border-brand-200 bg-white px-3 py-2.5 text-sm text-brand-900 outline-none focus:border-brand-500"
                >
                  {Array.from({ length: room.capacity }).map((_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} guest{i + 1 > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </label>

              <div className="flex flex-col justify-end">
                {total > 0 ? (
                  <p className="mb-2 text-sm text-brand-600">
                    {nights} night{nights > 1 ? 's' : ''} · <strong className="text-brand-900">₹{total.toLocaleString('en-IN')}</strong>
                  </p>
                ) : (
                  <p className="mb-2 text-sm text-brand-400">Select dates to see total</p>
                )}
                <Button
                  type="submit"
                  disabled={!room.available || submitting}
                  isFullWidth
                >
                  {submitting
                    ? 'Booking...'
                    : room.available
                    ? 'Book Now'
                    : 'Unavailable'}{' '}
                  {!submitting && room.available && <ArrowRight className="h-4 w-4" />}
                </Button>
              </div>

              {!user && (
                <p className="md:col-span-4 -mt-2 text-xs text-brand-500">
                  You'll be asked to log in to complete your booking.
                </p>
              )}
            </form>
          )}

          {error && !confirmation && (
            <p className="mt-4 text-sm font-medium text-red-600">{error}</p>
          )}
        </div>
      </div>
    </div>
  )
}
