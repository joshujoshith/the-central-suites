// Event controller - public read endpoints.
import Event from '../models/Event.js'
import asyncHandler from '../utils/asyncHandler.js'
import { AppError } from '../middleware/error.js'

// GET /api/events - list events, optionally by type or status.
export const getEvents = asyncHandler(async (req, res) => {
  const { eventType, status } = req.query
  const filter = {}

  if (eventType) filter.eventType = eventType
  if (status) filter.status = status

  const events = await Event.find(filter)
    .populate('venue', 'name location capacity')
    .sort({ date: 1 })
  res.json({ success: true, count: events.length, data: events })
})

// GET /api/events/:id - fetch a single event.
export const getEventById = asyncHandler(async (req, res, next) => {
  const event = await Event.findById(req.params.id).populate(
    'venue',
    'name location capacity'
  )
  if (!event) {
    return next(new AppError('Event not found', 404))
  }
  res.json({ success: true, data: event })
})
