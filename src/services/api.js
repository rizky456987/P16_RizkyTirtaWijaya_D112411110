import axios from 'axios'

// GANTI URL DI BAWAH INI dengan endpoint MockAPI milik kamu sendiri.
// Contoh: https://64abc123.mockapi.io/api
const BASE_URL = 'https://690123456789abcdef.mockapi.io/api'

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api
