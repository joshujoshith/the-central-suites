import { Link } from 'react-router-dom'
import { Users, BedDouble, Check, ArrowRight } from 'lucide-react'
import Button from '../ui/Button'

export default function RoomCard({ room }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-brand-100 bg-white shadow-sm transition hover:shadow-lg">
      <Link to={`/rooms/${room.id}`} className="relative block h-60 overflow-hidden">
        <img
          src={room.images[0]}
          alt={room.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {room.available ? (
          <span className="absolute left-4 top-4 rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white">
            Available
          </span>
        ) : (
          <span className="absolute left-4 top-4 rounded-full bg-gray-500 px-3 py-1 text-xs font-semibold text-white">
            Unavailable
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl font-semibold text-brand-900">{room.name}</h3>
          <p className="font-semibold text-brand-800">
            ₹{room.price.toLocaleString('en-IN')}
            <span className="text-xs font-normal text-brand-500"> /night</span>
          </p>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-brand-600">
          {room.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-brand-600">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-4 w-4" /> {room.capacity} guests
          </span>
          <span className="inline-flex items-center gap-1.5">
            <BedDouble className="h-4 w-4" /> {room.bedType}
          </span>
          <span>{room.size}</span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {room.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs text-brand-700"
            >
              <Check className="h-3 w-3" /> {amenity}
            </span>
          ))}
          {room.amenities.length > 3 && (
            <span className="px-1 text-xs text-brand-500">+{room.amenities.length - 3} more</span>
          )}
        </div>

        <div className="mt-6 flex-1" />
        <Button to={`/rooms/${room.id}`} variant={room.available ? 'primary' : 'secondary'} isFullWidth>
          {room.available ? 'Book Now' : 'View Details'} <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </article>
  )
}
