import { Router } from 'express'
import {
  getPackages,
  createPackage,
  updatePackage,
  deletePackage,
} from '../controllers/packageController.js'
import { protect, authorize } from '../middleware/auth.js'

const router = Router()

// Public read route.
router.get('/', getPackages)

// Admin/staff management.
router.post('/', protect, authorize('admin', 'staff'), createPackage)
router.put('/:id', protect, authorize('admin', 'staff'), updatePackage)
router.delete('/:id', protect, authorize('admin', 'staff'), deletePackage)

export default router
