/** Base URL for the FastAPI backend */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

/** API request timeout in milliseconds (30s for agent tool-calling latency) */
export const API_TIMEOUT = 30000;

/** Maximum input length in characters */
export const MAX_INPUT_LENGTH = 2000;

/** Placeholder text in the input field */
export const INPUT_PLACEHOLDER = 'Type your message... (try asking about the weather)';

/** Thinking indicator display text */
export const THINKING_TEXT = 'Agent is thinking...';

/** App title */
export const APP_TITLE = 'AI Chat Agent';

/** Empty response fallback text */
export const EMPTY_RESPONSE_TEXT = 'The agent returned an empty response.';
