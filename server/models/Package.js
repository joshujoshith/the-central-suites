// Package model - event packages offered with venue bookings.
import mongoose from 'mongoose'

const packageSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Package name is required'],
      trim: true,
    },
    description: {
      type: String,
    },
    price: {
      type: Number,
      required: [true, 'Package price is required'],
      min: [0, 'Price cannot be negative'],
    },
    includes: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
)

const Package = mongoose.model('Package', packageSchema)

export default Package
