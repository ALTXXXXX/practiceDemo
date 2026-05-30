/** Raw response shape from POST /api/v1/chat_agent?prompt=... */
export interface ChatAgentResponse {
  result: string;
}

/** Standardized error shape from the unified error handler */
export interface ApiError {
  message: string;
  statusCode: number | null;
}

/** Generic result wrapper for API calls */
export interface ApiResult<T> {
  data: T | null;
  error: ApiError | null;
  loading: boolean;
}
