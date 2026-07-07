import axios from 'axios'

// GANTI URL DI BAWAH INI dengan endpoint MockAPI milik kamu sendiri.
// Contoh: https://64abc123.mockapi.io/api
const BASE_URL = 'https://6a4c57d3f5eab0bb6b640358.mockapi.io'

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api
