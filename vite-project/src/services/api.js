import axios from 'axios'

const apiBaseUrl = (
  import.meta.env.VITE_API_URL || 'https://internship-2026-prxr.onrender.com/api'
).replace(/\/$/, '')

const API = axios.create({
  baseURL: apiBaseUrl,
})
export default API
