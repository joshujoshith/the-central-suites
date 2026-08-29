import { Router } from 'express'
import {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
  updateBookingStatus,
  payBooking,
} from '../controllers/bookingController.js'
import { protect, authorize } from '../middleware/auth.js'

const router = Router()

// All booking routes require an authenticated user.
router.use(protect)

router.post('/', createBooking)
router.get('/my', getMyBookings)
router.get('/:id', getBookingById)
router.put('/:id/cancel', cancelBooking)
router.put('/:id/status', authorize('admin', 'staff'), updateBookingStatus)
router.post('/:id/pay', payBooking)

export default router
