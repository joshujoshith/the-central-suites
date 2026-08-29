// Review model - guest testimonials / reviews.
import mongoose from 'mongoose'

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    name: {
      type: String,
      trim: true,
    },
    role: {
      type: String,
      trim: true,
    },
    quote: {
      type: String,
      required: [true, 'Review text is required'],
    },
    rating: {
      type: Number,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
    },
  },
  { timestamps: true }
)

const Review = mongoose.model('Review', reviewSchema)

export default Review
