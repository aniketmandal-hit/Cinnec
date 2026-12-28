import userModel from "../models/userModel.js";
export const getUserProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.params.id).select("-password -email");
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    const isFollowing = (user.followers || []).some(
      (id) => id.toString() === req.user.toString()
    );

    return res.json({
      success: true,
      user,
      isFollowing,
      followersCount: (user.followers || []).length,
      followingCount: (user.following || []).length,
    });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};