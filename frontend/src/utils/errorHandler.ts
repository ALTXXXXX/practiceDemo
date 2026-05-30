import { ElMessage } from 'element-plus';
import type { ApiError } from '@/types/api';
import { AxiosError } from 'axios';

/**
 * Normalizes any caught error into a structured ApiError.
 */
export function normalizeError(error: unknown): ApiError {
  if (error instanceof AxiosError) {
    // Network error (no response received)
    if (error.code === 'ERR_NETWORK') {
      return {
        message: 'Network error. Please check your connection and ensure the backend is running.',
        statusCode: null,
      };
    }

    // Timeout
    if (error.code === 'ECONNABORTED') {
      return {
        message: 'Request timed out. The agent may be processing a complex task. Please try again.',
        statusCode: null,
      };
    }

    // HTTP error with response
    const statusCode = error.response?.status ?? null;
    if (statusCode !== null && statusCode >= 500) {
      return {
        message: 'Server error. Please try again later.',
        statusCode,
      };
    }
    if (statusCode !== null && statusCode >= 400) {
      return {
        message: `Request error: ${error.response?.data?.detail || error.message}`,
        statusCode,
      };
    }
  }

  // Fallback for unknown errors
  if (error instanceof Error) {
    return {
      message: error.message || 'An unexpected error occurred.',
      statusCode: null,
    };
  }

  return {
    message: 'An unexpected error occurred.',
    statusCode: null,
  };
}

/**
 * Formats a caught error into a user-facing string.
 * Also shows an ElMessage toast for transient notification.
 */
export function formatApiError(error: unknown): string {
  const normalized = normalizeError(error);

  // Show toast for non-critical network/server errors
  if (normalized.statusCode === null) {
    ElMessage.error(normalized.message);
  }

  return normalized.message;
}
