import axios from "axios"
import { success } from "zod"
const cache = new Map()

const TTL = 10 * 60 * 1000


const fetchFromTmdb = async (endpoint, params = {}) => {

    const cacheKey = `${endpoint}:${JSON.stringify(params)}`

    const cached = cache.get(cacheKey)

    if (cached && Date.now() - cached.timestamp < TTL) {
        console.log('CACHE HIT')
        return cached.data
    }
        console.log('CALLED TMDB')
      
   const { data } = await axios.get(`https://api.themoviedb.org/3${endpoint}`, {
  params,
  headers: {
    Authorization: `Bearer ${process.env.TMDB_API_KEY}`,
  },
})
    cache.set(cacheKey, { data, timestamp: Date.now() })
    return data
}

export const getTrending = async (req, res) => {
    try {
        const  data  = await fetchFromTmdb(`/trending/movie/week`)
        return res.json({ success: true, results: data.results })

    } catch (error) {
        return res.status(502).json({ success: false, message: error.message })
    }
};

export const searchMedia = async (req, res) => {
    const query = req.query.query
    if(!query){
        return res.status(400).json({success: false, message: "Somethings wrong in query"})
    }
    try {
        const data = await fetchFromTmdb(`/search/multi`, {query})
        return res.json({success: true, results: data.results})
    } catch (error) {
        return res.status(502).json({success: false, message: error.message})
    }
}

export const getMediaDetails = async (req, res) => {
    const {type, id} = req.params;

    if(type !== 'movie' && type !== 'tv'){
        return res.status(400).json({success: false, message: "type not expected"})
    }
    try {
        const data = await fetchFromTmdb(`/${type}/${id}`)
        return res.json({success: true, data})
    } catch (error) {
        return res.status(502).json({success: false, message: error.message})
    }
}