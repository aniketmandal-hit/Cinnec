import dotenv from 'dotenv'
import express from 'express'
import helmet from 'helmet'
import {rateLimit} from 'express-rate-limit'
import connectDb from './config/db.js'
import cookieParser from 'cookie-parser';
import cors from 'cors'
import {authRoute} from './routes/authRoutes.js'
import {userRoute} from './routes/userRoutes.js'
import {watchlistRoute} from './routes/watchlistRoutes.js'
import { reviewRoute } from './routes/reviewRoutes.js';
import { tmdbRoute } from './routes/tmdbRoutes.js'
import feedRouter from './routes/feedRoutes.js';

dotenv.config()
const app = express()

// Required on Render/proxies so rate-limit reads the real user IP, not Render's proxy IP
app.set('trust proxy', 1)

connectDb()

// 1. Security headers
app.use(helmet())

// 2. General rate limiter (all /api routes: max 100 requests per 15 min per IP)
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, message: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
})

// 3. Strict rate limiter (auth routes: max 10 attempts per 15 min per IP)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: 'Too many login attempts. Try again in 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
})

app.use(express.json())
app.use(cookieParser());
app.use(cors({
    origin: [
      'http://localhost:5173',
      'https://cinnect-ten.vercel.app',
    ],
    credentials: true
}))

// Apply limiters before routes
app.use('/api', generalLimiter)
app.use('/api/auth', authLimiter)

const PORT = process.env.PORT || 5000

app.use('/api/auth', authRoute)
app.use('/api/user', userRoute)
app.use('/api/watchlist', watchlistRoute)
app.use('/api/review', reviewRoute)
app.use('/api/tmdb', tmdbRoute)
app.use('/api/feed', feedRouter);

app.get('/', (req, res)=>{
    res.send('hello world')
})

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => console.log(`Server started on PORT: ${PORT}`));
}

export default app;