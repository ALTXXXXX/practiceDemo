import { apiClient } from './index';
import type { ChatAgentResponse } from '@/types/api';

/**
 * Sends a user prompt to the chat agent endpoint.
 * The backend expects the prompt as a query parameter on a POST request.
 *
 * POST /api/v1/chat_agent?prompt=<string>
 *
 * @param prompt - The user's input text
 * @returns Promise resolving to the API response
 */
export function sendMessage(prompt: string): Promise<ChatAgentResponse> {
  return apiClient.post('/api/v1/chat_agent', null, {
    params: { prompt },
  }) as Promise<ChatAgentResponse>;
}
