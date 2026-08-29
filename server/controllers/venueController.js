// Venue controller - public read endpoints.
import Venue from '../models/Venue.js'
import asyncHandler from '../utils/asyncHandler.js'
import { AppError } from '../middleware/error.js'

// GET /api/venues - list venues, optionally by event type.
export const getVenues = asyncHandler(async (req, res) => {
  const { eventType, featured, available } = req.query
  const filter = {}

  if (eventType) filter.eventTypes = { $in: [eventType] }
  if (featured !== undefined) filter.featured = featured === 'true'
  if (available !== undefined) filter.available = available === 'true'

  const venues = await Venue.find(filter).sort({ startingPrice: 1 })
  res.json({ success: true, count: venues.length, data: venues })
})

// GET /api/venues/:id - fetch a single venue.
export const getVenueById = asyncHandler(async (req, res, next) => {
  const venue = await Venue.findById(req.params.id)
  if (!venue) {
    return next(new AppError('Venue not found', 404))
  }
  res.json({ success: true, data: venue })
})

// GET /api/venues/slug/:slug - fetch a single venue by its slug.
export const getVenueBySlug = asyncHandler(async (req, res, next) => {
  const venue = await Venue.findOne({ slug: req.params.slug })
  if (!venue) {
    return next(new AppError('Venue not found', 404))
  }
  res.json({ success: true, data: venue })
})

// POST /api/venues - create a venue (admin/staff).
export const createVenue = asyncHandler(async (req, res, next) => {
  const { name, slug, category, capacity, description, facilities, startingPrice, location, eventTypes, images, available, featured } = req.body

  if (!name || !description || !capacity || !startingPrice) {
    return next(new AppError('Name, description, capacity and starting price are required', 400))
  }

  const venue = await Venue.create({
    name,
    slug: slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    category,
    capacity,
    description,
    facilities: facilities || [],
    startingPrice,
    location,
    eventTypes: eventTypes || [],
    images: images || [],
    available: available !== undefined ? available : true,
    featured: featured || false,
  })

  res.status(201).json({ success: true, message: 'Venue created', data: venue })
})

// PUT /api/venues/:id - update a venue (admin/staff).
export const updateVenue = asyncHandler(async (req, res, next) => {
  const venue = await Venue.findById(req.params.id)
  if (!venue) return next(new AppError('Venue not found', 404))

  Object.keys(req.body).forEach((key) => {
    if (key in venue) venue[key] = req.body[key]
  })
  await venue.save()

  res.json({ success: true, message: 'Venue updated', data: venue })
})

// DELETE /api/venues/:id - delete a venue (admin/staff).
export const deleteVenue = asyncHandler(async (req, res, next) => {
  const venue = await Venue.findByIdAndDelete(req.params.id)
  if (!venue) return next(new AppError('Venue not found', 404))

  res.json({ success: true, message: 'Venue deleted', data: { id: req.params.id } })
})
