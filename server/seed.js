// Seed script - populates the database from the Phase 2 mock data so the
// public API has real content to serve. Run with: npm run seed
//
// It is safe to run multiple times (upserts by unique field match on name).
import mongoose from 'mongoose'
import env from './config/env.js'

import Room from './models/Room.js'
import Venue from './models/Venue.js'
import Package from './models/Package.js'
import GalleryImage from './models/GalleryImage.js'
import Review from './models/Review.js'

// Phase 2 mock data (shared single source during development).
import rooms from '../client/src/data/rooms.js'
import venues from '../client/src/data/venues.js'
import packages from '../client/src/data/packages.js'
import galleryImages from '../client/src/data/gallery.js'
import testimonials from '../client/src/data/testimonials.js'

async function seed() {
  if (!env.mongoUri) {
    console.error('MONGO_URI is not set. Cannot seed.')
    process.exit(1)
  }

  await mongoose.connect(env.mongoUri)
  console.log('[seed] Connected to MongoDB')

  // Rooms
  const roomOps = rooms.map((room) => ({
    updateOne: {
      filter: { name: room.name },
      update: {
        $set: {
          name: room.name,
          slug: room.id,
          category: room.category,
          description: room.description,
          capacity: room.capacity,
          bedType: room.bedType,
          size: room.size,
          price: room.price,
          images: room.images,
          amenities: room.amenities,
          available: room.available,
          featured: room.featured,
        },
      },
      upsert: true,
    },
  }))
  await Room.bulkWrite(roomOps)
  console.log(`[seed] Upserted ${rooms.length} rooms`)

  // Venues
  const venueOps = venues.map((venue) => ({
    updateOne: {
      filter: { name: venue.name },
      update: {
        $set: {
          name: venue.name,
          slug: venue.id,
          category: venue.category,
          capacity: venue.capacity,
          description: venue.description,
          facilities: venue.facilities,
          startingPrice: venue.startingPrice,
          location: venue.location,
          eventTypes: venue.eventTypes,
          images: venue.images,
          available: venue.available,
          featured: venue.featured,
        },
      },
      upsert: true,
    },
  }))
  await Venue.bulkWrite(venueOps)
  console.log(`[seed] Upserted ${venues.length} venues`)

  // Packages
  const packageOps = packages.map((pkg) => ({
    updateOne: {
      filter: { name: pkg.name },
      update: {
        $set: {
          name: pkg.name,
          description: pkg.description,
          price: pkg.price,
          includes: pkg.includes,
        },
      },
      upsert: true,
    },
  }))
  await Package.bulkWrite(packageOps)
  console.log(`[seed] Upserted ${packages.length} packages`)

  // Gallery images
  const galleryOps = galleryImages.map((img) => ({
    updateOne: {
      filter: { image: img.image },
      update: {
        $set: {
          title: img.title,
          category: img.category,
          image: img.image,
        },
      },
      upsert: true,
    },
  }))
  await GalleryImage.bulkWrite(galleryOps)
  console.log(`[seed] Upserted ${galleryImages.length} gallery images`)

  // Reviews / testimonials
  const reviewOps = testimonials.map((t) => ({
    updateOne: {
      filter: { quote: t.quote },
      update: {
        $set: {
          name: t.name,
          role: t.role,
          quote: t.quote,
          rating: t.rating,
        },
      },
      upsert: true,
    },
  }))
  await Review.bulkWrite(reviewOps)
  console.log(`[seed] Upserted ${testimonials.length} reviews`)

  console.log('[seed] Done')
  await mongoose.disconnect()
}

seed().catch((err) => {
  console.error('[seed] Failed:', err)
  process.exit(1)
})
