import axios from 'axios';
import toast from 'react-hot-toast';
import { ERROR_MESSAGES } from '../utils/constants.js';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'https://dev.woliba.io/v1/';

const api = axios.create({
  baseURL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  },
  timeout: 30000
});

api.interceptors.response.use(
  (response) => {
    const body = response.data;
    if (body && (body.status === 'failed' || body.status === false)) {
      const code = body.code || body.error_code || '-500';
      const message =
        ERROR_MESSAGES[code] || body.error || body.message || ERROR_MESSAGES.DEFAULT;
      return Promise.reject({ code, message, raw: body });
    }
    return response;
  },
  (error) => {
    if (!error.response) {
      return Promise.reject({
        code: 'NETWORK',
        message: 'Network error. Please check your connection.',
        raw: error
      });
    }
    const body = error.response.data || {};
    const code = body.code || body.error_code || String(error.response.status);
    const message =
      ERROR_MESSAGES[code] || body.error || body.message || ERROR_MESSAGES.DEFAULT;
    return Promise.reject({ code, message, raw: body });
  }
);

export const toastApiError = (err) => {
  const msg = err?.message || ERROR_MESSAGES.DEFAULT;
  toast.error(msg);
};

export default api;
