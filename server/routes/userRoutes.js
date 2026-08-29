import { Router } from 'express'
import {
  getUsers,
  createUser,
  updateUserRole,
  deleteUser,
} from '../controllers/userController.js'
import { protect, authorize } from '../middleware/auth.js'

const router = Router()

// All user management routes require an admin.
router.use(protect, authorize('admin'))

router.get('/', getUsers)
router.post('/', createUser)
router.put('/:id/role', updateUserRole)
router.delete('/:id', deleteUser)

export default router
