import reviewModel from "../../models/reviewModel.js";
import userModel from "../../models/userModel.js";


export const getReviews = async (req, res) => {
    const userId = req.user
    if(!userId){
        return res.json({success: false, message: "No user found"})
    }
    const {mediaId} = req.query
    if(!mediaId) return res.json({success: false, message: "movie not found"})

        try {
             const reviews = await reviewModel.find({mediaId})
    .populate('user', 'name username')
    .sort({createdAt: -1})

    if(reviews) return res.json({success: true, reviews})
        } catch (error) {
            return res.json({success: false, message: error.message})
        }

   
}