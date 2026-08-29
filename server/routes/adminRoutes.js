import { Router } from 'express'
import { getDashboardStats } from '../controllers/adminController.js'
import { protect, authorize } from '../middleware/auth.js'

const router = Router()

// Admin/staff only.
router.get('/stats', protect, authorize('admin', 'staff'), getDashboardStats)

export default router
