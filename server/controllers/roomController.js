// Room controller - public read endpoints + admin/staff management (CRUD).
import Room from '../models/Room.js'
import asyncHandler from '../utils/asyncHandler.js'
import { AppError } from '../middleware/error.js'

// GET /api/rooms - list rooms, optionally filtered by category/availability.
export const getRooms = asyncHandler(async (req, res) => {
  const { category, featured, available } = req.query
  const filter = {}

  if (category) filter.category = category
  if (featured !== undefined) filter.featured = featured === 'true'
  if (available !== undefined) filter.available = available === 'true'

  const rooms = await Room.find(filter).sort({ price: 1 })
  res.json({ success: true, count: rooms.length, data: rooms })
})

// GET /api/rooms/:id - fetch a single room.
export const getRoomById = asyncHandler(async (req, res, next) => {
  const room = await Room.findById(req.params.id)
  if (!room) {
    return next(new AppError('Room not found', 404))
  }
  res.json({ success: true, data: room })
})

// GET /api/rooms/slug/:slug - fetch a single room by its slug.
export const getRoomBySlug = asyncHandler(async (req, res, next) => {
  const room = await Room.findOne({ slug: req.params.slug })
  if (!room) {
    return next(new AppError('Room not found', 404))
  }
  res.json({ success: true, data: room })
})

// POST /api/rooms - create a room (admin/staff).
export const createRoom = asyncHandler(async (req, res, next) => {
  const { name, slug, category, description, capacity, bedType, size, price, images, amenities, available, featured } = req.body

  if (!name || !description || !capacity || !price) {
    return next(new AppError('Name, description, capacity and price are required', 400))
  }

  const room = await Room.create({
    name,
    slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    category,
    description,
    capacity,
    bedType,
    size,
    price,
    images: images || [],
    amenities: amenities || [],
    available: available !== undefined ? available : true,
    featured: featured || false,
  })

  res.status(201).json({ success: true, message: 'Room created', data: room })
})

// PUT /api/rooms/:id - update a room (admin/staff).
export const updateRoom = asyncHandler(async (req, res, next) => {
  const room = await Room.findById(req.params.id)
  if (!room) return next(new AppError('Room not found', 404))

  Object.keys(req.body).forEach((key) => {
    if (key in room) room[key] = req.body[key]
  })
  await room.save()

  res.json({ success: true, message: 'Room updated', data: room })
})

// DELETE /api/rooms/:id - delete a room (admin/staff).
export const deleteRoom = asyncHandler(async (req, res, next) => {
  const room = await Room.findByIdAndDelete(req.params.id)
  if (!room) return next(new AppError('Room not found', 404))

  res.json({ success: true, message: 'Room deleted', data: { id: req.params.id } })
})
