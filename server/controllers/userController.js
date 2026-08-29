// User controller - admin management of accounts & roles.
// Only admins can create users and change roles (staff can be granted
// access to staff-level admin features in a later refinement).
import User from '../models/User.js'
import asyncHandler from '../utils/asyncHandler.js'
import { AppError } from '../middleware/error.js'

const API_FIELDS = 'name email phone role profileImage createdAt'

// GET /api/users - list all users (admin).
export const getUsers = asyncHandler(async (req, res) => {
  const { role } = req.query
  const filter = role ? { role } : {}
  const users = await User.find(filter).select(API_FIELDS).sort({ createdAt: -1 })

  res.json({ success: true, count: users.length, data: users })
})

// POST /api/users - create a staff/admin account (admin).
export const createUser = asyncHandler(async (req, res, next) => {
  const { name, email, phone, password, role } = req.body

  if (!name || !email || !password) {
    return next(new AppError('Name, email and password are required', 400))
  }
  if (password.length < 6) {
    return next(new AppError('Password must be at least 6 characters', 400))
  }
  if (!['staff', 'admin'].includes(role)) {
    return next(new AppError('Role must be "staff" or "admin"', 400))
  }

  const userExists = await User.findOne({ email })
  if (userExists) {
    return next(new AppError('A user with this email already exists', 409))
  }

  const user = await User.create({ name, email, phone, password, role })

  res.status(201).json({
    success: true,
    message: `${role} account created`,
    data: { id: user._id, name: user.name, email: user.email, role: user.role },
  })
})

// PUT /api/users/:id/role - change a user's role (admin).
export const updateUserRole = asyncHandler(async (req, res, next) => {
  const { role } = req.body
  if (!['customer', 'staff', 'admin'].includes(role)) {
    return next(new AppError('Role must be customer, staff or admin', 400))
  }

  const user = await User.findById(req.params.id)
  if (!user) return next(new AppError('User not found', 404))

  if (user._id.toString() === req.user._id.toString() && role !== 'admin') {
    return next(new AppError('You cannot demote yourself', 400))
  }

  user.role = role
  await user.save()

  res.json({ success: true, message: 'Role updated', data: { id: user._id, role: user.role } })
})

// DELETE /api/users/:id - delete a user (admin).
export const deleteUser = asyncHandler(async (req, res, next) => {
  const user = await User.findById(req.params.id)
  if (!user) return next(new AppError('User not found', 404))

  if (user._id.toString() === req.user._id.toString()) {
    return next(new AppError('You cannot delete your own account', 400))
  }

  await user.deleteOne()
  res.json({ success: true, message: 'User deleted', data: { id: req.params.id } })
})
