// Contact enquiry controller - stores messages from the contact form.
import { body, validationResult } from 'express-validator'
import ContactEnquiry from '../models/ContactEnquiry.js'
import asyncHandler from '../utils/asyncHandler.js'
import { AppError } from '../middleware/error.js'

// Validation rules for the contact form fields.
export const validateContact = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').trim().isEmail().withMessage('Please provide a valid email'),
  body('subject').trim().notEmpty().withMessage('Subject is required'),
  body('message').trim().notEmpty().withMessage('Message is required'),
]

// POST /api/contact - create and store a new enquiry.
export const createEnquiry = asyncHandler(async (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    const message = errors.array().map((e) => e.msg).join(', ')
    return next(new AppError(message, 400))
  }

  const enquiry = await ContactEnquiry.create(req.body)
  res.status(201).json({
    success: true,
    message: 'Thank you! Your enquiry has been received.',
    data: enquiry,
  })
})
