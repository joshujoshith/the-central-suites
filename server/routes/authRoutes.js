import { Router } from 'express'
import {
  register,
  login,
  logout,
  getMe,
  updateProfile,
  validateRegister,
  validateLogin,
} from '../controllers/authController.js'
import { protect } from '../middleware/auth.js'

const router = Router()

router.post('/register', validateRegister, register)
router.post('/login', validateLogin, login)
router.post('/logout', logout)

// Protected routes.
router.get('/me', protect, getMe)
router.put('/profile', protect, updateProfile)

export default router
