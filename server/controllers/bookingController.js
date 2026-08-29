// Booking controller - room & event bookings for authenticated users.
import Booking from '../models/Booking.js'
import asyncHandler from '../utils/asyncHandler.js'
import { AppError } from '../middleware/error.js'
import { buildRoomBooking, buildEventBooking } from '../services/bookingService.js'

// POST /api/bookings - create a room or event booking.
export const createBooking = asyncHandler(async (req, res, next) => {
  const { type } = req.body

  let payload
  if (type === 'room') {
    payload = await buildRoomBooking(req.body)
  } else if (type === 'event') {
    payload = await buildEventBooking(req.body)
  } else {
    return next(new AppError('Booking type must be "room" or "event"', 400))
  }

  const booking = await Booking.create({ ...payload, user: req.user._id })

  res.status(201).json({
    success: true,
    message: 'Booking created successfully',
    data: booking,
  })
})

// GET /api/bookings/my - list the current user's bookings.
export const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate('room', 'name images price')
    .populate('venue', 'name images startingPrice')
    .populate('package', 'name')
    .sort({ createdAt: -1 })

  res.json({ success: true, count: bookings.length, data: bookings })
})

// GET /api/bookings/:id - fetch a single booking (owner or staff/admin).
export const getBookingById = asyncHandler(async (req, res, next) => {
  const booking = await Booking.findById(req.params.id)
    .populate('room', 'name images price')
    .populate('venue', 'name images startingPrice')
    .populate('package', 'name')
    .populate('user', 'name email phone')

  if (!booking) {
    return next(new AppError('Booking not found', 404))
  }

  const isOwner = booking.user?._id.toString() === req.user._id.toString()
  const isStaff = ['staff', 'admin'].includes(req.user.role)
  if (!isOwner && !isStaff) {
    return next(new AppError('You do not have access to this booking', 403))
  }

  res.json({ success: true, data: booking })
})

// PUT /api/bookings/:id/cancel - cancel an eligible booking.
export const cancelBooking = asyncHandler(async (req, res, next) => {
  const booking = await Booking.findById(req.params.id)

  if (!booking) {
    return next(new AppError('Booking not found', 404))
  }

  const isOwner = booking.user.toString() === req.user._id.toString()
  const isStaff = ['staff', 'admin'].includes(req.user.role)
  if (!isOwner && !isStaff) {
    return next(new AppError('You do not have permission to cancel this booking', 403))
  }

  if (booking.status === 'completed' || booking.status === 'cancelled') {
    return next(new AppError(`This booking is already ${booking.status}`, 400))
  }

  booking.status = 'cancelled'
  await booking.save()

  res.json({ success: true, message: 'Booking cancelled', data: booking })
})

// PUT /api/bookings/:id/status - update a booking's status (staff/admin).
export const updateBookingStatus = asyncHandler(async (req, res, next) => {
  const allowed = ['pending', 'confirmed', 'completed', 'cancelled']
  const { status } = req.body

  if (!allowed.includes(status)) {
    return next(new AppError('Invalid booking status', 400))
  }

  const booking = await Booking.findById(req.params.id)
  if (!booking) return next(new AppError('Booking not found', 404))

  booking.status = status
  await booking.save()

  res.json({ success: true, message: `Booking marked ${status}`, data: booking })
})

// POST /api/bookings/:id/pay - mock checkout. Marks the booking as paid
// (paymentStatus -> paid) and confirms it. Reserved for the booking owner.
export const payBooking = asyncHandler(async (req, res, next) => {
  const booking = await Booking.findById(req.params.id).populate('user', 'name email')

  if (!booking) return next(new AppError('Booking not found', 404))

  const isOwner = booking.user?._id?.toString() === req.user._id.toString()
  const isStaff = ['staff', 'admin'].includes(req.user.role)
  if (!isOwner && !isStaff) {
    return next(new AppError('You do not have permission to pay for this booking', 403))
  }

  if (booking.status === 'cancelled') {
    return next(new AppError('A cancelled booking cannot be paid', 400))
  }
  if (booking.paymentStatus === 'paid') {
    return next(new AppError('This booking is already paid', 400))
  }

  const total = booking.totalPrice || 0
  const tax = Math.round(total * 0.18)
  const grandTotal = total + tax

  // Simulated payment processing (replaces a real gateway integration).
  booking.paymentStatus = 'paid'
  booking.status = 'confirmed'
  booking.qrCode = `TCS-${booking.bookingId}-PAID`
  await booking.save()

  res.json({
    success: true,
    message: 'Payment successful',
    data: {
      booking,
      receipt: {
        subtotal: total,
        tax,
        grandTotal,
        method: 'mock-gateway',
      },
    },
  })
})
