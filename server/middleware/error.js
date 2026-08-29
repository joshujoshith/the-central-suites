import env from '../config/env.js'

// Centralized error-handling middleware.
// Express recognizes this by its 4-argument signature (err, req, res, next).
export class AppError extends Error {
  constructor(message, statusCode) {
    super(message)
    this.statusCode = statusCode
    this.isOperational = true
    Error.captureStackTrace(this, this.constructor)
  }
}

export function notFound(req, res, next) {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404))
}

export function errorHandler(err, req, res, next) {
  let { statusCode = 500, message = 'Server error' } = err

  // Handle invalid Mongoose ObjectIds.
  if (err.name === 'CastError') {
    statusCode = 400
    message = 'Invalid resource ID'
  }

  // Handle duplicate key errors (e.g. unique email).
  if (err.code === 11000) {
    statusCode = 400
    message = 'That value is already in use'
  }

  // Handle Mongoose validation errors.
  if (err.name === 'ValidationError') {
    statusCode = 400
    message = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ')
  }

  // Never leak stack traces to the client in production.
  const response = { success: false, message }
  if (env.nodeEnv === 'development') {
    response.stack = err.stack
  }

  // eslint-disable-next-line no-console
  console.error(`[error] ${statusCode} - ${message}`)

  res.status(statusCode).json(response)
}
