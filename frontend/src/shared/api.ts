import axios from 'axios'

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL, // '/api' in dev
    headers: { 'Content-Type': 'application/json' },
})
