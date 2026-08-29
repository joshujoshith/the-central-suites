// GalleryImage model - images shown on the public gallery.
import mongoose from 'mongoose'

const galleryImageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      trim: true,
      required: [true, 'Category is required'],
    },
    image: {
      type: String,
      required: [true, 'Image URL is required'],
    },
  },
  { timestamps: true }
)

const GalleryImage = mongoose.model('GalleryImage', galleryImageSchema)

export default GalleryImage
