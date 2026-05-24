import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Maps to your Express server's base router endpoint
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;