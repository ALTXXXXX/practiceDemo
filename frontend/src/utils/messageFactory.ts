import type { ChatMessage, MessageRole, MessageStatus } from '@/types/chat';

/** Generates a unique ID using crypto.randomUUID */
function generateId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback for environments without crypto.randomUUID
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

/** Returns an ISO 8601 timestamp for the current moment */
function nowISO(): string {
  return new Date().toISOString();
}

/**
 * Creates a ChatMessage object with a unique ID and timestamp.
 * Pure factory function — no side effects.
 */
export function createMessage(
  role: MessageRole,
  content: string,
  status: MessageStatus = 'complete',
  errorMessage: string | null = null,
): ChatMessage {
  return {
    id: generateId(),
    role,
    content,
    timestamp: nowISO(),
    status,
    errorMessage,
  };
}

/** Creates an empty placeholder message for the assistant (status: 'thinking') */
export function createPlaceholder(): ChatMessage {
  return createMessage('assistant', '', 'thinking');
}

/** Creates a user message ready for display */
export function createUserMessage(content: string): ChatMessage {
  return createMessage('user', content, 'complete');
}

/** Creates an assistant message from the API response */
export function createAssistantMessage(content: string): ChatMessage {
  return createMessage('assistant', content, 'complete');
}

/** Creates an error assistant message */
export function createErrorMessage(errorText: string): ChatMessage {
  return createMessage('assistant', errorText, 'error', errorText);
}
