import axios from 'axios';
const baseURL= import.meta.env.VITE_API_URL
const api = axios.create({
  baseURL: `${baseURL}/api`,
  withCredentials: true,
  // The Render server can take close to a minute to wake up. Without a
  // timeout a sleeping or crashed server leaves pages loading forever.
  timeout: 60000,
});

export default api;
