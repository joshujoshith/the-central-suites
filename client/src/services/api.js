// Central Axios instance for all API calls.
// Uses the Vite base URL from the environment and includes cookies
// (the JWT is stored in an HTTP-only cookie, so we send credentials).
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
})

export default api
