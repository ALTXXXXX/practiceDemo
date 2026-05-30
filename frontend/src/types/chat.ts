/** Role of a message participant */
export type MessageRole = 'user' | 'assistant';

/** Status of a message in its lifecycle */
export type MessageStatus = 'sending' | 'thinking' | 'complete' | 'error';

/** A single turn in the conversation */
export interface ChatMessage {
  /** Unique identifier (UUID v4 generated client-side) */
  id: string;
  /** Who sent the message */
  role: MessageRole;
  /** The text content */
  content: string;
  /** ISO 8601 timestamp of creation */
  timestamp: string;
  /** Current lifecycle status */
  status: MessageStatus;
  /** Error message if status is 'error', null otherwise */
  errorMessage: string | null;
}

/** Payload for creating a new user message */
export interface CreateUserMessage {
  content: string;
}
