// Package controller - public read + admin/staff management endpoints.
import Package from '../models/Package.js'
import asyncHandler from '../utils/asyncHandler.js'
import { AppError } from '../middleware/error.js'

// GET /api/packages - list all event packages.
export const getPackages = asyncHandler(async (req, res) => {
  const packages = await Package.find().sort({ price: 1 })
  res.json({ success: true, count: packages.length, data: packages })
})

// POST /api/packages - create a package (admin/staff).
export const createPackage = asyncHandler(async (req, res, next) => {
  const { name, description, price, includes } = req.body

  if (!name || !price) {
    return next(new AppError('Package name and price are required', 400))
  }

  const pkg = await Package.create({
    name,
    description: description || '',
    price,
    includes: includes || [],
  })

  res.status(201).json({ success: true, message: 'Package created', data: pkg })
})

// PUT /api/packages/:id - update a package (admin/staff).
export const updatePackage = asyncHandler(async (req, res, next) => {
  const pkg = await Package.findById(req.params.id)
  if (!pkg) return next(new AppError('Package not found', 404))

  Object.keys(req.body).forEach((key) => {
    if (key in pkg) pkg[key] = req.body[key]
  })
  await pkg.save()

  res.json({ success: true, message: 'Package updated', data: pkg })
})

// DELETE /api/packages/:id - delete a package (admin/staff).
export const deletePackage = asyncHandler(async (req, res, next) => {
  const pkg = await Package.findByIdAndDelete(req.params.id)
  if (!pkg) return next(new AppError('Package not found', 404))

  res.json({ success: true, message: 'Package deleted', data: { id: req.params.id } })
})
