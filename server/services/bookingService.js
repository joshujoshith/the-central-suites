// Booking service - isolates availability checks, conflict detection and
// pricing so controllers stay thin and logic can be tested/reused.
import Booking from '../models/Booking.js'
import Room from '../models/Room.js'
import Venue from '../models/Venue.js'
import { AppError } from '../middleware/error.js'

// Count nights between two dates (check-out minus check-in), minimum 1.
export function countNights(checkIn, checkOut) {
  const msPerDay = 24 * 60 * 60 * 1000
  const nights = Math.round(
    (new Date(checkOut) - new Date(checkIn)) / msPerDay
  )
  return Math.max(1, nights)
}

// Validate that check-out is after check-in.
export function validateDates(checkIn, checkOut) {
  if (new Date(checkOut) <= new Date(checkIn)) {
    throw new AppError('Check-out date must be after check-in date', 400)
  }
}

// Check whether a room is free across the requested dates.
// Excludes cancelled bookings.
export async function isRoomAvailable(roomId, checkIn, checkOut) {
  const conflict = await Booking.findOne({
    room: roomId,
    type: 'room',
    status: { $ne: 'cancelled' },
    checkIn: { $lt: new Date(checkOut) },
    checkOut: { $gt: new Date(checkIn) },
  })
  return !conflict
}

// Check whether a venue is free on the requested date.
// Excludes cancelled bookings.
export async function isVenueAvailable(venueId, eventDate) {
  const start = new Date(eventDate)
  start.setUTCHours(0, 0, 0, 0)
  const end = new Date(start)
  end.setUTCHours(23, 59, 59, 999)

  const conflict = await Booking.findOne({
    venue: venueId,
    type: 'event',
    status: { $ne: 'cancelled' },
    eventDate: { $gte: start, $lte: end },
  })
  return !conflict
}

// Build the payload for a room booking, throwing if anything is invalid.
export async function buildRoomBooking(body) {
  const { roomId, checkIn, checkOut, guests } = body

  if (!roomId || !checkIn || !checkOut) {
    throw new AppError('Room, check-in and check-out dates are required', 400)
  }
  validateDates(checkIn, checkOut)

  const room = await Room.findById(roomId)
  if (!room) throw new AppError('Room not found', 404)
  if (!room.available) throw new AppError('This room is currently unavailable', 400)

  if (guests && guests > room.capacity) {
    throw new AppError(`This room accommodates a maximum of ${room.capacity} guests`, 400)
  }

  if (!(await isRoomAvailable(roomId, checkIn, checkOut))) {
    throw new AppError('This room is already booked for the selected dates', 409)
  }

  const nights = countNights(checkIn, checkOut)
  return {
    type: 'room',
    room: room._id,
    checkIn: new Date(checkIn),
    checkOut: new Date(checkOut),
    nights,
    guests: guests || room.capacity,
    totalPrice: room.price * nights,
  }
}

// Build the payload for an event/venue booking, throwing if anything is invalid.
export async function buildEventBooking(body) {
  const { venueId, eventDate, eventType, guests, packageId, requirements } = body

  if (!venueId || !eventDate || !eventType) {
    throw new AppError('Venue, event date and event type are required', 400)
  }

  const venue = await Venue.findById(venueId)
  if (!venue) throw new AppError('Venue not found', 404)
  if (!venue.available) throw new AppError('This venue is currently unavailable', 400)

  if (guests && guests > venue.capacity) {
    throw new AppError(`This venue accommodates a maximum of ${venue.capacity} guests`, 400)
  }

  if (!(await isVenueAvailable(venueId, eventDate))) {
    throw new AppError('This venue is already booked for the selected date', 409)
  }

  return {
    type: 'event',
    venue: venue._id,
    eventDate: new Date(eventDate),
    eventType,
    package: packageId || undefined,
    requirements: requirements || '',
    guests: guests || venue.capacity,
    totalPrice: venue.startingPrice,
  }
}
