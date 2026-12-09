import axios from 'axios'

const apiBaseUrl = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '')

const API = axios.create({
  baseURL: apiBaseUrl,
})
export default API
