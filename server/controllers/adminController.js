// Admin controller - dashboard statistics for staff/admin.
import Booking from '../models/Booking.js'
import Room from '../models/Room.js'
import Venue from '../models/Venue.js'
import Package from '../models/Package.js'
import User from '../models/User.js'
import asyncHandler from '../utils/asyncHandler.js'

const STATUSES = ['pending', 'confirmed', 'completed', 'cancelled']

// GET /api/admin/stats - aggregate metrics for the admin dashboard.
export const getDashboardStats = asyncHandler(async (req, res) => {
  const [bookingCount, roomCount, venueCount, packageCount, userCount] = await Promise.all([
    Booking.countDocuments(),
    Room.countDocuments(),
    Venue.countDocuments(),
    Package.countDocuments(),
    User.countDocuments(),
  ])

  const [byStatus, revenueResult] = await Promise.all([
    Booking.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Booking.aggregate([
      {
        $match: {
          paymentStatus: 'paid',
          status: { $in: ['confirmed', 'completed'] },
        },
      },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } },
    ]),
  ])

  const statusCounts = {}
  byStatus.forEach((s) => {
    statusCounts[s._id] = s.count
  })
  STATUSES.forEach((s) => {
    if (!statusCounts[s]) statusCounts[s] = 0
  })

  const recentBookings = await Booking.find()
    .populate('user', 'name email')
    .populate('room', 'name')
    .populate('venue', 'name')
    .sort({ createdAt: -1 })
    .limit(8)

  const revenue = revenueResult[0]?.total || 0

  res.json({
    success: true,
    data: {
      counts: {
        bookings: bookingCount,
        rooms: roomCount,
        venues: venueCount,
        packages: packageCount,
        users: userCount,
      },
      bookings: { total: bookingCount, byStatus: statusCounts },
      revenue,
      recentBookings,
    },
  })
})
