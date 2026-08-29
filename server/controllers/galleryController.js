// Gallery image controller - public read endpoints.
import GalleryImage from '../models/GalleryImage.js'
import asyncHandler from '../utils/asyncHandler.js'

// GET /api/gallery - list gallery images, optionally filtered by category.
export const getGalleryImages = asyncHandler(async (req, res) => {
  const { category } = req.query
  const filter = {}
  if (category) filter.category = category

  const images = await GalleryImage.find(filter).sort({ createdAt: 1 })
  res.json({ success: true, count: images.length, data: images })
})
