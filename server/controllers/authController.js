// Auth controller - register, login, logout and profile endpoints.
import { body, validationResult } from 'express-validator'
import User from '../models/User.js'
import asyncHandler from '../utils/asyncHandler.js'
import { AppError } from '../middleware/error.js'
import { signToken } from '../utils/jwt.js'
import env from '../config/env.js'

// Cookie name for the JWT.
export const COOKIE_NAME = 'token'

// Validation rules for registration.
export const validateRegister = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').trim().isEmail().withMessage('Please provide a valid email'),
  body('phone').optional().trim(),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters'),
  body('confirmPassword')
    .custom((value, { req }) => value === req.body.password)
    .withMessage('Passwords do not match'),
]

// Validation rules for login.
export const validateLogin = [
  body('email').trim().isEmail().withMessage('Please provide a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
]

// Helper: set the JWT as an HTTP-only cookie.
function setTokenCookie(res, user) {
  const token = signToken(user)
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  })
  return token
}

// POST /api/auth/register
export const register = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    const message = errors.array().map((e) => e.msg).join(', ')
    return next(new AppError(message, 400))
  }

  const { name, email, phone, password } = req.body

  const userExists = await User.findOne({ email })
  if (userExists) {
    return next(new AppError('An account with this email already exists', 409))
  }

  const user = await User.create({ name, email, phone, password })

  setTokenCookie(res, user)
  res.status(201).json({
    success: true,
    message: 'Account created successfully',
    data: { id: user._id, name: user.name, email: user.email, role: user.role },
  })
})

// POST /api/auth/login
export const login = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    const message = errors.array().map((e) => e.msg).join(', ')
    return next(new AppError(message, 400))
  }

  const { email, password } = req.body

  // select('+password') because the field is hidden by default.
  const user = await User.findOne({ email }).select('+password')
  if (!user || !(await user.comparePassword(password))) {
    return next(new AppError('Invalid email or password', 401))
  }

  setTokenCookie(res, user)
  res.json({
    success: true,
    message: 'Logged in successfully',
    data: { id: user._id, name: user.name, email: user.email, role: user.role },
  })
})

// POST /api/auth/logout - clears the auth cookie.
export const logout = asyncHandler(async (req, res) => {
  res.clearCookie(COOKIE_NAME)
  res.json({ success: true, message: 'Logged out successfully' })
})

// GET /api/auth/me - return the currently authenticated user.
export const getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      phone: req.user.phone,
      role: req.user.role,
    },
  })
})

// PUT /api/auth/profile - update the current user's profile.
export const updateProfile = asyncHandler(async (req, res, next) => {
  const { name, phone } = req.body
  const user = await User.findById(req.user._id)

  if (name) user.name = name
  if (phone !== undefined) user.phone = phone
  await user.save()

  res.json({
    success: true,
    message: 'Profile updated',
    data: {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    },
  })
})
