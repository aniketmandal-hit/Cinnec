import reviewModel from "../../models/reviewModel.js";

export const likeReview = async (req, res) => {
    const userId = req.user
    const {reviewId} = req.body
    if(!userId){
        return res.json({success: false, message: "No user found"})
    }
    if(!reviewId){
        return res.json({succcess: false, message: "No review found"})
    }
    try {
        const review = await reviewModel.findById(reviewId)
    if(!review){
        return res.json({success: false, message: "Review not found"})
    }

    const alreadyLiked = review.likes.includes(userId);

    if(alreadyLiked){
       review.likes.pull(userId)
    } else{
       review.likes.push(userId)
    }
    await review.save()
    return res.json({
        success: true,
        likes: review.likes,
        })

    } catch (error) {
        return res.json({success: false, message: error.message})
    }
    
}