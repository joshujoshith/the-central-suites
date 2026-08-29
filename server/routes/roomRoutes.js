import { Router } from 'express'
import {
  getRooms,
  getRoomById,
  getRoomBySlug,
  createRoom,
  updateRoom,
  deleteRoom,
} from '../controllers/roomController.js'
import { protect, authorize } from '../middleware/auth.js'

const router = Router()

// Public read routes.
router.get('/', getRooms)
router.get('/slug/:slug', getRoomBySlug)
router.get('/:id', getRoomById)

// Admin/staff management.
router.post('/', protect, authorize('admin', 'staff'), createRoom)
router.put('/:id', protect, authorize('admin', 'staff'), updateRoom)
router.delete('/:id', protect, authorize('admin', 'staff'), deleteRoom)

export default router
