import { Router } from 'express'
import {
  getVenues,
  getVenueById,
  getVenueBySlug,
  createVenue,
  updateVenue,
  deleteVenue,
} from '../controllers/venueController.js'
import { protect, authorize } from '../middleware/auth.js'

const router = Router()

// Public read routes.
router.get('/', getVenues)
router.get('/slug/:slug', getVenueBySlug)
router.get('/:id', getVenueById)

// Admin/staff management.
router.post('/', protect, authorize('admin', 'staff'), createVenue)
router.put('/:id', protect, authorize('admin', 'staff'), updateVenue)
router.delete('/:id', protect, authorize('admin', 'staff'), deleteVenue)

export default router
