import express from "express";
import { authUser } from "../middleware/authMiddleware.js";
import { deleteReview, review } from "../controllers/reviewControllers/reviewController.js";
import { getReviews } from "../controllers/reviewControllers/showReviewsController.js";
import { myReview } from "../controllers/reviewControllers/myReviews.js";
import { likeReview } from "../controllers/reviewControllers/likeReview.js";
import { addReviewSchema } from '../validators/schemas.js'
import { validate } from "../middleware/validate.js";

export const reviewRoute = express.Router();

reviewRoute.post('/add-review',authUser,validate(addReviewSchema) , review)
reviewRoute.post('/dlt-review',authUser, deleteReview)
reviewRoute.get('/reviews',authUser, getReviews)
reviewRoute.get('/my-reviews',authUser, myReview)
reviewRoute.post('/like-review',authUser, likeReview)