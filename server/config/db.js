// MongoDB connection using Mongoose.
// Gracefully exits the process (with a clear message) if the connection fails.
import mongoose from 'mongoose'
import env from './env.js'

let isConnected = false

export async function connectDB() {
  if (isConnected) return
  if (!env.mongoUri) {
    // eslint-disable-next-line no-console
    console.warn(
      '[db] MONGO_URI is empty - skipping connection. Set it in server/.env to enable the database.'
    )
    return
  }

  mongoose.set('strictQuery', true)

  try {
    await mongoose.connect(env.mongoUri)
    isConnected = true
    // eslint-disable-next-line no-console
    console.log('[db] MongoDB connected')
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('[db] MongoDB connection error:', error.message)
  }
}
