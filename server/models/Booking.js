// Booking model - single model for both room and event bookings.
// Status flow: pending -> confirmed -> completed | cancelled
import mongoose from 'mongoose'

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      unique: true,
      trim: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Booking must belong to a user'],
    },
    type: {
      type: String,
      enum: ['room', 'event'],
      required: [true, 'Booking type is required'],
    },

    // Room booking fields
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Room',
    },
    checkIn: {
      type: Date,
    },
    checkOut: {
      type: Date,
    },
    nights: {
      type: Number,
      default: 0,
    },

    // Event booking fields
    venue: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Venue',
    },
    eventDate: {
      type: Date,
    },
    eventType: {
      type: String,
      trim: true,
    },
    package: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Package',
    },
    requirements: {
      type: String,
      default: '',
    },

    // Shared fields
    guests: {
      type: Number,
      min: [1, 'Guests must be at least 1'],
    },
    totalPrice: {
      type: Number,
      min: [0, 'Total price cannot be negative'],
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'pending',
    },
    qrCode: {
      type: String,
      default: '',
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },
  },
  { timestamps: true }
)

// Generate a unique booking id (e.g. TCS-123456) on creation.
bookingSchema.pre('save', async function () {
  if (!this.bookingId) {
    this.bookingId = `TCS-${Date.now().toString().slice(-6)}${Math.floor(
      Math.random() * 100
    )}`
  }
})

const Booking = mongoose.model('Booking', bookingSchema)

export default Booking
