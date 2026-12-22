import express from "express";
import { authUser } from "../middleware/authMiddleware.js";
import { deleteReview, review } from "../controllers/reviewControllers/reviewController.js";

export const reviewRoute = express.Router();

reviewRoute.post('/add-review',authUser, review)
reviewRoute.post('/dlt-review',authUser, deleteReview)