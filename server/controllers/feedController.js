import activityModel from '../models/activityModel.js';
import userModel from '../models/userModel.js'

export const getFeed = async (req, res) => {
    const userId = req.user;
    const {cursor} = req.query
    const limit = Number(req.query.limit) || 10;

    try {
        const currentUser = await userModel.findById(userId).select('following')

    if(!currentUser || currentUser.following.length === 0){
        return res.json({success: true, feed: [], nextCursor: null})
    }

   const filter = { actor: { $in: currentUser.following } };
    if(cursor){
        filter.createdAt = {$lt: new Date(cursor)}
    }
    const feed = await activityModel.find(filter)
    .sort({createdAt: -1})
    .limit(limit)
    .populate('actor', 'name username' )

    const nextCursor = feed.length === limit ? feed[feed.length - 1].createdAt : null

    return res.json({success: true, feed, nextCursor })
    } catch (error) {
        return res.json({success: false, message: error.message})
    }
}