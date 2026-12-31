import reviewModel from "../../models/reviewModel.js";
import activityModel from "../../models/activityModel.js";

export const review = async (req, res) => {
    const userId = req.user;
    const { mediaId, mediaTitle, posterPath, rating, comment } = req.body

    if (!userId) {
        return res.json({ success: false, message: "User not found" })
    };

    try {
        const existingReview = await reviewModel.findOne({
            user: userId,
            mediaId,
        });

        if (existingReview) {
            return res.json({
                success: false,
                message: "You have already reviewed this title.",
            });
        }
    } catch (error) {
        return res.json({
            success: false,
            message: error.message
        })
    }


    try {
        const reviewItems = new reviewModel({
            user: userId,
            mediaId,
            mediaTitle,
            posterPath,
            rating,
            comment,
            likes: []
        })
        await reviewItems.save()

        await activityModel.create({
            actor: userId,       // whatever variable holds the logged-in user's ID in addReview
            type: 'REVIEW',
            mediaId,
            mediaTitle,
            posterPath,
            rating,
        })

        return res.json({ success: true, message: "Review published successfully" })
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }

}

export const deleteReview = async (req, res) => {
    const userId = req.user;
    const { reviewId } = req.body
    if (!userId) {
        return res.json({ success: false, message: "User not found" })
    }
    if (!reviewId) {
        return res.json({ success: false, message: "No review found" })
    }

    try {
        const deleteItem = await reviewModel.findOneAndDelete({ _id: reviewId, user: userId })
        if (!deleteItem) {
            return res.json({ success: false, message: "Review not found" })
        }
        await activityModel.findOneAndDelete({
            actor: userId,
            type: 'REVIEW',
            mediaId: deleteItem.mediaId,
        });
        return res.json({ success: true, deleteItem })
    } catch (error) {
        return res.json({ success: false, message: error.message })
    }


}