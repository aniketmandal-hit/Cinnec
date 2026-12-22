import reviewModel from "../../models/reviewModel.js";

export const review = async(req, res)=>{
    const userId = req.user;
    const {mediaId, mediaTitle, posterPath, rating, comment} = req.body

    if(!userId) {
        return res.json({success: false, message: "User not found"})
    };
    try {
         const reviewItems = new reviewModel({
        user: userId, 
        mediaId,
        mediaTitle,
        posterPath,
        rating,
        comment
    }) 
    await reviewItems.save()
    return res.json({success: true, message: "Review published successfully"})
    } catch (error) {
        return res.json({success: false, message: error.message})
    }
   
}

export const deleteReview = async (req, res) => {
    const userId = req.user;
    const {reviewId} = req.body
    if(!userId){
        return res.json({success: false, message: "User not found"})
    }
    if(!reviewId){
        return res.json({success: false, message: "No review found"})
    }

    try {
        const deleteItem = await reviewModel.findOneAndDelete({_id: reviewId, user: userId})
        if(!deleteItem){
            return res.json({success: false, message: "Review not found"})
        } 
        return res.json({success: true, deleteItem})
    } catch (error) {
        return res.json({success: false, message: error.message})
    }


}