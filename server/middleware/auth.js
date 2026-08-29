// Authentication & authorization middleware.
// - protect: verifies the JWT cookie and loads the current user.
// - authorize: restricts routes to specific roles.
import User from '../models/User.js'
import { AppError } from './error.js'
import { verifyToken } from '../utils/jwt.js'
import { COOKIE_NAME } from '../controllers/authController.js'

// Protect a route - requires a valid, signed-in user.
export const protect = async (req, res, next) => {
  try {
    const token = req.cookies?.[COOKIE_NAME]

    if (!token) {
      return next(new AppError('Not authenticated. Please log in.', 401))
    }

    const decoded = verifyToken(token)
    // Exclude the password field when loading the user.
    const user = await User.findById(decoded.id).select('-password')

    if (!user) {
      return next(new AppError('The user belonging to this token no longer exists', 401))
    }

    req.user = user
    return next()
  } catch (err) {
    return next(new AppError('Not authenticated. Please log in.', 401))
  }
}

// Authorize a route for one or more roles. Must be used AFTER protect.
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError('You do not have permission to perform this action', 403))
    }
    return next()
  }
}
