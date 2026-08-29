// The Central Suites - Express backend entry point.
// Phase 1: minimal, clean server shell with health check and
// centralized error handling. API routes arrive in Phase 3.
import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import cookieParser from 'cookie-parser'

import env from './config/env.js'
import { connectDB } from './config/db.js'
import { notFound, errorHandler } from './middleware/error.js'

// API routes.
import authRoutes from './routes/authRoutes.js'
import roomRoutes from './routes/roomRoutes.js'
import venueRoutes from './routes/venueRoutes.js'
import eventRoutes from './routes/eventRoutes.js'
import packageRoutes from './routes/packageRoutes.js'
import galleryRoutes from './routes/galleryRoutes.js'
import reviewRoutes from './routes/reviewRoutes.js'
import contactRoutes from './routes/contactRoutes.js'
import bookingRoutes from './routes/bookingRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import userRoutes from './routes/userRoutes.js'

const app = express()

// Parse JSON bodies.
app.use(express.json())

// Parse cookies (used for the JWT auth cookie).
app.use(cookieParser())

// Allow the frontend (different origin in dev) to call this API.
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
)

// Request logging in development.
if (env.nodeEnv === 'development') {
  app.use(morgan('dev'))
}

// Health check - useful for verifying the server is running.
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: `The Central Suites API is running`,
    environment: env.nodeEnv,
    time: new Date().toISOString(),
  })
})

// API resource routes.
app.use('/api/auth', authRoutes)
app.use('/api/rooms', roomRoutes)
app.use('/api/venues', venueRoutes)
app.use('/api/events', eventRoutes)
app.use('/api/packages', packageRoutes)
app.use('/api/gallery', galleryRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/contact', contactRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/users', userRoutes)

// 404 handler for unknown routes.
app.use(notFound)

// Centralized error handler - always last.
app.use(errorHandler)

const start = async () => {
  await connectDB()
  app.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`[server] API running on http://localhost:${env.port}`)
  })
}

start()
