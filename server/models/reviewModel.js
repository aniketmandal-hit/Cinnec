import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
    required: true
  },
  mediaId: {
    type: String,
    required: true
  },
  mediaTitle: String,
  posterPath: String,
  rating: {
    type: Number,
    required: true,
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot exceed 5']
  },
  comment: {
    type: String,
    trim: true,
    maxlength: [500, 'Comment cannot exceed 500 characters']
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user',
  }]
}, { timestamps: true });

  reviewSchema.index({ user: 1, mediaId: 1 }, { unique: true });
const reviewModel = mongoose.models.review || mongoose.model('review', reviewSchema);
export default reviewModel;