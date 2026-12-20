import mongoose from "mongoose";
import userModel from "../models/userModel.js";

export const followControl = async (req, res) => {
    const userId = req.user;
    const { targetId } = req.query;

    if (!userId) {
        return res.json({ success: false, message: 'User not found' });
    }

    if (userId == targetId) {
        return res.json({ success: false, message: 'You cannot follow yourself' });
    }

    try {
        const targetUser = await userModel.findById(targetId);

        if (!targetUser) {
            return res.json({ success: false, message: 'Target user not found' });
        }

        const isFollowing = await userModel.exists({
            _id: new mongoose.Types.ObjectId(userId),
            following: new mongoose.Types.ObjectId(targetId)
        });

        if (isFollowing) {
            await userModel.findByIdAndUpdate(userId, {
                $pull: { following: new mongoose.Types.ObjectId(targetId) }
            });
            await userModel.findByIdAndUpdate(targetId, {
                $pull: { followers: new mongoose.Types.ObjectId(userId) }
            });

            return res.json({
                success: true,
                isFollowing: false,
                message: `Unfollowed ${targetUser.username}`
            });
        } else {
            await userModel.findByIdAndUpdate(userId, {
                $addToSet: { following: new mongoose.Types.ObjectId(targetId) }
            });
            await userModel.findByIdAndUpdate(targetId, {
                $addToSet: { followers: new mongoose.Types.ObjectId(userId) }
            });

            return res.json({
                success: true,
                isFollowing: true,
                message: `started following ${targetUser.username}`
            });
        }

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};