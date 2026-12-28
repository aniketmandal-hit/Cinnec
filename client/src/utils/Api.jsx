import axios from "axios"

const api = axios.create({
    baseURL: 'https://cinnect-backend.onrender.com',
    withCredentials: true
})
export default api
