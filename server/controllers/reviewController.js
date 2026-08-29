// Review controller - public read + create endpoints.
import Review from '../models/Review.js'
import asyncHandler from '../utils/asyncHandler.js'

// GET /api/reviews - list all public reviews.
export const getReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find().sort({ createdAt: -1 })
  res.json({ success: true, count: reviews.length, data: reviews })
})

// POST /api/reviews - create a new review.
export const createReview = asyncHandler(async (req, res) => {
  const review = await Review.create(req.body)
  res.status(201).json({ success: true, data: review })
})
