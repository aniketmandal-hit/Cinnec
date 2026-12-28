import reviewModel from "../../models/reviewModel.js";

export const getReviews = async (req, res) => {
  const userId = req.user;
  if (!userId) {
    return res.json({ success: false, message: "No user found" });
  }

  const { mediaId } = req.query;
  if (!mediaId) {
    return res.json({ success: false, message: "movie not found" });
  }

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const skip = (page - 1) * limit;

  try {
    const reviews = await reviewModel
      .find({ mediaId })
      .populate("user", "name username")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalReviews = await reviewModel.countDocuments({ mediaId });
    const totalPages = Math.ceil(totalReviews / limit);

    return res.json({ success: true, reviews, totalPages });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};