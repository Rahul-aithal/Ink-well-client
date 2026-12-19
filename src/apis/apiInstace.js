import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL
const api = axios.create({
  baseURL: `${baseURL}/api`,
  withCredentials: true,
  // The Render server can take close to a minute to wake up. Without a
  // timeout a sleeping or crashed server leaves pages loading forever.
  timeout: 60000,
});

// When the access token expires, get a new one once and retry the request.
// If that fails too, the session is over: sign out locally and say so.
let refreshing = null;
let onSessionExpired = () => {};

export const setSessionExpiredHandler = (handler) => {
  onSessionExpired = handler;
};

const NO_REFRESH = ["/sign-in", "/sign-up", "/refresh-accessToken", "/sign-out"];

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const status = error.response?.status;
    if (
      status !== 401 ||
      !original ||
      original._retried ||
      NO_REFRESH.some((path) => original.url?.startsWith(path))
    ) {
      return Promise.reject(error);
    }

    original._retried = true;
    try {
      refreshing = refreshing || api.post("/refresh-accessToken");
      await refreshing;
      return api(original);
    } catch (refreshError) {
      onSessionExpired();
      return Promise.reject(error);
    } finally {
      refreshing = null;
    }
  }
);

export default api;
