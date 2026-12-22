import userModel from "../models/userModel.js"

export const getFollowingList = async (req, res) => {
  try {
    const userId = await userModel.findById(req.user) // match whatever your getPendingFollowers uses
    const following = await userModel.find({
      _id: { $in: userId.following }
    }).select('name username bio')

    res.json({
      success: true,
      followingCount: userId.following.length,
      following
    })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
}