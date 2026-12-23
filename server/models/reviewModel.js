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
    required: true
  },
  comment: String
}, { timestamps: true });

const reviewModel = mongoose.models.review || mongoose.model('review', reviewSchema);
export default reviewModel;