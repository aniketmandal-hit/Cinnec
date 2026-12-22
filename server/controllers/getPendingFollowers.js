import userModel from "../models/userModel.js"

export const getPendingFollowers = async (req, res) => {
  try {
    const userId = await userModel.findById(req.user)
    const pending = await userModel.find({
      _id: { $in: userId.followers, $nin: userId.following }
    }).select('name username bio')

    res.json({
      success: true,
      followersCount: userId.followers.length,
      pending
    })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
}