import axios from 'axios';
import type { AxiosInstance } from 'axios';
import { API_BASE_URL, API_TIMEOUT } from '@/constants';

/**
 * Axios instance pre-configured for the backend API.
 *
 * - baseURL: FastAPI backend (uses Vite proxy in dev)
 * - timeout: 30s (accounts for agent tool-calling latency)
 * - Response interceptor: normalizes errors into a consistent shape
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor — passes through data on success, normalizes errors
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Re-throw so callers can handle with normalizeError / formatApiError
    return Promise.reject(error);
  },
);
