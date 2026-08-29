// Payment model - tracks payment attempts and their state.
// NOTE: Payment logic (Razorpay) is isolated in services; this model
// only stores payment records. Raw card data is NEVER stored.
import mongoose from 'mongoose'

const paymentSchema = new mongoose.Schema(
  {
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0, 'Amount cannot be negative'],
    },
    currency: {
      type: String,
      default: 'INR',
    },
    method: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },
    transactionId: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
)

const Payment = mongoose.model('Payment', paymentSchema)

export default Payment
