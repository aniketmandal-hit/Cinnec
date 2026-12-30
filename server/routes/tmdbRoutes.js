import express from 'express'
import { getMediaDetails, getTrending, searchMedia } from '../controllers/tmdbController.js'

export const tmdbRoute = express.Router()

tmdbRoute.get('/trending', getTrending)
tmdbRoute.get('/search', searchMedia)
tmdbRoute.get('/:type/:id', getMediaDetails);