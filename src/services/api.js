import axios from 'axios'

// Endpoint MockAPI milik kamu.
const BASE_URL = 'https://6a4c57d3f5eab0bb6b640358.mockapi.io/api/v1'

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api
