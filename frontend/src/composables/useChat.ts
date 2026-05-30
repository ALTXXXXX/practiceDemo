import { computed } from 'vue';
import { useChatStore } from '@/stores/chatStore';
import { sendMessage } from '@/api/chat';
import { formatApiError } from '@/utils/errorHandler';
import { EMPTY_RESPONSE_TEXT } from '@/constants';

/**
 * Core chat business logic composable.
 *
 * This is the sole intermediary between Vue components and the store/API layer.
 * Components call functions from this composable — never the store or API directly.
 */
export function useChat() {
  const store = useChatStore();

  // ─── Reactive state (readonly from component perspective) ───
  const messages = computed(() => store.messages);
  const isSending = computed(() => store.isSending);
  const globalError = computed(() => store.globalError);

  // ─── Actions ────────────────────────────────────────────────

  /**
   * Full send flow:
   * 1. Validate input
   * 2. Add user message to store (instant UI)
   * 3. Add assistant placeholder (shows thinking indicator)
   * 4. Call API
   * 5. Update assistant message with result or error
   */
  async function send(content: string): Promise<void> {
    // Guard: prevent double-submit
    if (store.isSending) return;

    const trimmed = content.trim();
    // Guard: ignore empty input
    if (!trimmed) return;

    store.setSending(true);
    store.setGlobalError(null);

    // Optimistic UI: show user message immediately
    store.addUserMessage(trimmed);

    // Show thinking indicator
    const placeholder = store.addAssistantPlaceholder();

    try {
      const response = await sendMessage(trimmed);

      const resultContent =
        response.result && response.result.trim()
          ? response.result
          : EMPTY_RESPONSE_TEXT;

      store.completeAssistantMessage(placeholder.id, resultContent);
    } catch (error: unknown) {
      const errorText = formatApiError(error);
      store.errorAssistantMessage(placeholder.id, errorText);

      // For network-level errors (no status code), also set global error
      const isNetworkError =
        error instanceof Error &&
        'code' in error &&
        (error as { code: string }).code === 'ERR_NETWORK';
      if (isNetworkError) {
        store.setGlobalError(errorText);
      }
    } finally {
      store.setSending(false);
    }
  }

  /** Clear the entire conversation */
  function clearConversation(): void {
    store.clearMessages();
  }

  /** Retry the last user message (for error recovery) */
  async function retryLastMessage(): Promise<void> {
    const allMessages = store.messages;
    // Find the last user message
    let lastUserContent = '';
    for (let i = allMessages.length - 1; i >= 0; i--) {
      if (allMessages[i].role === 'user') {
        lastUserContent = allMessages[i].content;
        break;
      }
    }
    if (!lastUserContent) return;

    // Remove the last assistant message (the errored one)
    if (allMessages.length > 0 && allMessages[allMessages.length - 1].role === 'assistant') {
      store.messages.pop();
    }

    // Re-send
    await send(lastUserContent);
  }

  return {
    messages,
    isSending,
    globalError,
    send,
    clearConversation,
    retryLastMessage,
  };
}
