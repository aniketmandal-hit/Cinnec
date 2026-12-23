import reviewModel from "../../models/reviewModel.js";


export const myReview = async (req, res) => {
    const userId = req.user

    if(!userId){
        return res.json({success: false, message: "user not found"})
    }

    try {
         const myReviewItems  = await reviewModel
         .find({user: userId})
         .sort({createdAt: -1})
         return res.json({success: true, myReviewItems})
    } catch (error) {
        return res.json({success: false, message: error.message})
    }
   
}