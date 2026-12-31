import express from 'express';
import { getFeed } from '../controllers/feedController.js';
import { authUser } from '../middleware/authMiddleware.js';


const feedRouter = express.Router();

feedRouter.get('/', authUser, getFeed);

export default feedRouter;