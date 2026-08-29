import { Link } from 'react-router-dom'
import { Users, MapPin, ArrowRight } from 'lucide-react'
import Button from '../ui/Button'

export default function VenueCard({ venue }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-brand-100 bg-white shadow-sm transition hover:shadow-lg">
      <Link to={`/events/${venue.id}`} className="relative block h-60 overflow-hidden">
        <img
          src={venue.images[0]}
          alt={venue.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-4 top-4 rounded-full bg-brand-800 px-3 py-1 text-xs font-semibold text-white">
          {venue.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl font-semibold text-brand-900">{venue.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-brand-600">
          {venue.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-brand-600">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-4 w-4" /> Up to {venue.capacity} guests
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4" /> {venue.location}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {venue.eventTypes.slice(0, 3).map((type) => (
            <span
              key={type}
              className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs text-brand-700"
            >
              {type}
            </span>
          ))}
        </div>

        <div className="mt-6 flex-1" />
        <div className="flex items-center justify-between">
          <p className="font-semibold text-brand-800">
            ₹{venue.startingPrice.toLocaleString('en-IN')}
            <span className="text-xs font-normal text-brand-500"> onwards</span>
          </p>
          <Button to={`/events/${venue.id}`} size="sm">
            Request Booking <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  )
}
