import express from 'express'
import { authUser } from '../middleware/authMiddleware.js'
import { login, logout, register } from '../controllers/authController.js'
import { registerSchema, loginSchema } from '../validators/schemas.js';
import { validate } from '../middleware/validate.js';

export const authRoute = express.Router()

authRoute.post('/register',validate(registerSchema) , register)
authRoute.post('/login',validate(loginSchema), login)
authRoute.post('/logout', authUser, logout)
