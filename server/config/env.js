// Loads and validates environment variables from the .env file.
// Centralizes access to configuration so the rest of the app uses
// one source of truth instead of process.env scattered everywhere.
import dotenv from 'dotenv'

dotenv.config()

const env = {
  port: process.env.PORT || 5001,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  mongoUri: process.env.MONGO_URI || '',
  jwtSecret: process.env.JWT_SECRET || '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
  },
  razorpay: {
    keyId: process.env.RAZORPAY_KEY_ID || '',
    keySecret: process.env.RAZORPAY_KEY_SECRET || '',
  },
  email: {
    user: process.env.EMAIL_USER || '',
    password: process.env.EMAIL_PASSWORD || '',
    from: process.env.EMAIL_FROM || '',
  },
}

// Helpful warning instead of crashing, so the app can still boot in dev.
if (env.nodeEnv !== 'production' && !env.mongoUri) {
  // eslint-disable-next-line no-console
  console.warn('[config] MONGO_URI is not set. Database features will not work.')
}

export default env
