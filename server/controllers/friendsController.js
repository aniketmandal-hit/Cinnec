import userModel from "../models/userModel.js";

export const friendsController = async(req, res)=>{
    try {
        const userId =  req.user;

    if(!userId){
        return res.json({success: false, message: "No user found" })
    }
    const user = await userModel.findById(userId)
        if(!user){
           return res.json({success: false, message: "User not find"})
        
    }
    const friends = await userModel
    .find({ _id: { $in: user.following }, following: req.user })
    .select("name username bio")
    return res.json({success: true, friends})
        
    } catch (error) {
        return res.json({success: false, message: error.message})
    }
    
}