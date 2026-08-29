import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Hotel,
  PartyPopper,
  CalendarCheck2,
  CalendarX2,
  BedDouble,
  LogOut,
  XCircle,
  User as UserIcon,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import Button from '../components/ui/Button'
import {
  getMyBookings,
  cancelBooking,
} from '../services/bookingService'
import { updateProfile } from '../services/authService'
import getErrorMessage from '../utils/getErrorMessage'

const statusStyles = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-green-100 text-green-700',
  completed: 'bg-sky-100 text-sky-700',
  cancelled: 'bg-red-100 text-red-700',
}

const statusActive = ['pending', 'confirmed']

export default function Account() {
  const { user, logout, updateUser } = useAuth()
  const navigate = useNavigate()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cancellingId, setCancellingId] = useState(null)
  const [view, setView] = useState('all')

  // Profile editing
  const [profile, setProfile] = useState({ name: user?.name || '', phone: user?.phone || '' })
  const [profileMsg, setProfileMsg] = useState('')
  const [profileError, setProfileError] = useState('')

  const loadBookings = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await getMyBookings()
      setBookings(res.data.data)
    } catch (err) {
      setError(getErrorMessage(err, 'Could not load your bookings.'))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBookings()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleCancel = async (id) => {
    setCancellingId(id)
    setError('')
    try {
      await cancelBooking(id)
      await loadBookings()
    } catch (err) {
      setError(getErrorMessage(err, 'Could not cancel this booking.'))
    } finally {
      setCancellingId(null)
    }
  }

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  const handleProfileSave = async (e) => {
    e.preventDefault()
    setProfileMsg('')
    setProfileError('')
    try {
      const res = await updateProfile(profile)
      updateUser?.(res.data.data)
      setProfileMsg('Profile updated.')
    } catch (err) {
      setProfileError(getErrorMessage(err, 'Could not update your profile.'))
    }
  }

  const filtered = view === 'all' ? bookings : bookings.filter((b) => b.type === view)
  const activeCount = bookings.filter((b) => statusActive.includes(b.status)).length
  const completedCount = bookings.filter((b) => b.status === 'completed').length
  const cancelledCount = bookings.filter((b) => b.status === 'cancelled').length
  const roomCount = bookings.filter((b) => b.type === 'room').length
  const eventCount = bookings.filter((b) => b.type === 'event').length

  return (
    <div className="bg-brand-50 pb-20 pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-brand-900">My Account</h1>
            <p className="mt-1 text-sm text-brand-500">Welcome back, {user?.name}!</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button to="/rooms" variant="secondary">Book a Stay</Button>
            <Button to="/events" variant="secondary">Plan an Event</Button>
            <Button variant="primary" onClick={handleLogout}>
              <LogOut className="h-4 w-4" /> Logout
            </Button>
          </div>
        </div>

        {error && (
          <div className="mt-6 rounded-md bg-red-50 p-4 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={<Hotel className="h-5 w-5" />} label="Total bookings" value={bookings.length} />
          <StatCard icon={<CalendarCheck2 className="h-5 w-5" />} label="Active" value={activeCount} />
          <StatCard icon={<CalendarCheck2 className="h-5 w-5" />} label="Completed" value={completedCount} />
          <StatCard icon={<CalendarX2 className="h-5 w-5" />} label="Cancelled" value={cancelledCount} />
        </div>

        {/* Main grid: bookings + profile */}
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          {/* Bookings */}
          <div className="lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-xl font-semibold text-brand-900">Your Bookings</h2>
              <div className="flex gap-1 rounded-md border border-brand-200 bg-white p-1">
                {[
                  ['all', `All (${bookings.length})`],
                  ['room', `Rooms (${roomCount})`],
                  ['event', `Events (${eventCount})`],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setView(key)}
                    className={`rounded px-3 py-1.5 text-sm font-medium transition ${
                      view === key ? 'bg-brand-800 text-white' : 'text-brand-600 hover:bg-brand-50'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <p className="mt-6 text-sm text-brand-500">Loading your bookings...</p>
            ) : filtered.length === 0 ? (
              <div className="mt-6 rounded-lg border border-dashed border-brand-200 bg-white p-10 text-center">
                <p className="font-medium text-brand-700">No {view !== 'all' ? view : ''} bookings yet</p>
                <p className="mt-1 text-sm text-brand-500">
                  Once you book a room or event, it will appear here.
                </p>
              </div>
            ) : (
              <ul className="mt-6 space-y-4">
                {filtered.map((booking) => (
                  <BookingItem
                    key={booking._id}
                    booking={booking}
                    cancelling={cancellingId === booking._id}
                    onCancel={() => handleCancel(booking._id)}
                  />
                ))}
              </ul>
            )}
          </div>

          {/* Profile */}
          <div>
            <div className="rounded-xl border border-brand-100 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <UserIcon className="h-5 w-5 text-brand-700" />
                <h2 className="font-serif text-xl font-semibold text-brand-900">Profile</h2>
              </div>

              <form onSubmit={handleProfileSave} className="mt-5 space-y-4">
                <label className="block text-sm font-medium text-brand-700">
                  Name
                  <input
                    className="mt-1 w-full rounded-md border border-brand-200 bg-white px-3 py-2.5 text-sm text-brand-900 outline-none focus:border-brand-500"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  />
                </label>
                <label className="block text-sm font-medium text-brand-700">
                  Phone
                  <input
                    className="mt-1 w-full rounded-md border border-brand-200 bg-white px-3 py-2.5 text-sm text-brand-900 outline-none focus:border-brand-500"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    placeholder="+91..."
                  />
                </label>
                <label className="block text-sm font-medium text-brand-700">
                  Email
                  <input
                    className="mt-1 w-full rounded-md border border-brand-200 bg-brand-50 px-3 py-2.5 text-sm text-brand-500 outline-none"
                    value={user?.email || ''}
                    disabled
                  />
                </label>
                <label className="block text-sm font-medium text-brand-700">
                  Role
                  <input
                    className="mt-1 w-full rounded-md border border-brand-200 bg-brand-50 px-3 py-2.5 text-sm capitalize text-brand-500 outline-none"
                    value={user?.role || ''}
                    disabled
                  />
                </label>

                {profileMsg && <p className="rounded-md bg-green-50 px-3 py-2 text-sm text-green-700">{profileMsg}</p>}
                {profileError && <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">{profileError}</p>}

                <Button type="submit" variant="secondary" isFullWidth>
                  Save Changes
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon, label, value }) {
  return (
    <div className="rounded-xl border border-brand-100 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2 text-brand-500">{icon}</div>
      <p className="mt-3 text-3xl font-semibold text-brand-900">{value}</p>
      <p className="mt-1 text-sm text-brand-500">{label}</p>
    </div>
  )
}

function BookingItem({ booking, cancelling, onCancel }) {
  const image = booking.type === 'room' ? booking.room?.images?.[0] : booking.venue?.images?.[0]
  const title = booking.type === 'room' ? booking.room?.name : booking.venue?.name
  const subtitle = booking.type === 'room'
    ? `${new Date(booking.checkIn).toLocaleDateString()} → ${new Date(booking.checkOut).toLocaleDateString()} · ${booking.nights} night${booking.nights > 1 ? 's' : ''}`
    : `${new Date(booking.eventDate).toLocaleDateString()} · ${booking.eventType}`
  const cancellable = statusActive.includes(booking.status)

  return (
    <li className="flex flex-col gap-4 rounded-xl border border-brand-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
      <div className="h-20 w-full shrink-0 overflow-hidden rounded-lg bg-brand-100 sm:h-20 sm:w-28">
        {image ? (
          <img src={image} alt={title} className="h-full w-full object-cover" />
        ) : null}
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-2">
          {booking.type === 'room' ? (
            <BedDouble className="h-4 w-4 text-brand-500" />
          ) : (
            <PartyPopper className="h-4 w-4 text-brand-500" />
          )}
          <h3 className="font-semibold text-brand-900">{title}</h3>
          <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${statusStyles[booking.status]}`}>
            {booking.status}
          </span>
        </div>
        <p className="mt-1 text-sm text-brand-600">{subtitle}</p>
        <p className="mt-1 text-sm text-brand-600">
          {booking.guests} guest{booking.guests > 1 ? 's' : ''} ·{' '}
          <span className="font-semibold text-brand-900">₹{booking.totalPrice.toLocaleString('en-IN')}</span>
        </p>
        <p className="mt-1 text-xs text-brand-400">Ref: {booking.bookingId}</p>
      </div>

      {cancellable && (
        <button
          type="button"
          onClick={onCancel}
          disabled={cancelling}
          className="inline-flex shrink-0 items-center gap-1.5 self-end rounded-md border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50 sm:self-center"
        >
          <XCircle className="h-4 w-4" />
          {cancelling ? 'Cancelling...' : 'Cancel'}
        </button>
      )}
    </li>
  )
}
