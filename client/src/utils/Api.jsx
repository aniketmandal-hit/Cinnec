import axios from "axios"

const BASE_URL = import.meta.env.DEV
  ? 'http://localhost:5000' // your local backend port
  : 'https://cinnec.onrender.com';

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api
