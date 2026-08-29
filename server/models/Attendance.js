// Attendance model - tracks event check-in attendance (QR verification).
import mongoose from 'mongoose'

const attendanceSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event is required'],
    },
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
      required: [true, 'Booking is required'],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    checkInTime: {
      type: Date,
    },
    status: {
      type: String,
      enum: ['checked_in', 'absent'],
      default: 'absent',
    },
  },
  { timestamps: true }
)

// Prevent duplicate check-ins for the same booking/event.
attendanceSchema.index({ event: 1, booking: 1 }, { unique: true })

const Attendance = mongoose.model('Attendance', attendanceSchema)

export default Attendance
