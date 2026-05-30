import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { ChatMessage } from '@/types/chat';
import {
  createUserMessage,
  createPlaceholder,
} from '@/utils/messageFactory';

export const useChatStore = defineStore('chat', () => {
  // ─── State ───────────────────────────────────────────────
  const messages = ref<ChatMessage[]>([]);
  const isSending = ref(false);
  const globalError = ref<string | null>(null);

  // ─── Getters ─────────────────────────────────────────────
  const lastMessage = computed<ChatMessage | null>(() =>
    messages.value.length > 0 ? messages.value[messages.value.length - 1] : null,
  );

  const messageCount = computed(() => messages.value.length);

  // ─── Actions ─────────────────────────────────────────────

  /** Add a user message to the conversation and return it */
  function addUserMessage(content: string): ChatMessage {
    const msg = createUserMessage(content);
    messages.value.push(msg);
    return msg;
  }

  /** Add an empty placeholder for the assistant (thinking state) */
  function addAssistantPlaceholder(): ChatMessage {
    const msg = createPlaceholder();
    messages.value.push(msg);
    return msg;
  }

  /** Update an existing assistant message with content/status/error */
  function updateAssistantMessage(
    id: string,
    updates: { content?: string; status?: ChatMessage['status']; errorMessage?: string | null },
  ): void {
    const index = messages.value.findIndex((m) => m.id === id);
    if (index === -1) return;

    const current = messages.value[index];
    messages.value[index] = {
      ...current,
      ...updates,
    };
  }

  /** Complete the assistant message with content from API */
  function completeAssistantMessage(id: string, content: string): void {
    updateAssistantMessage(id, {
      content,
      status: 'complete',
      errorMessage: null,
    });
  }

  /** Mark an assistant message as errored */
  function errorAssistantMessage(id: string, errorText: string): void {
    updateAssistantMessage(id, {
      content: errorText,
      status: 'error',
      errorMessage: errorText,
    });
  }

  /** Clear all messages and reset state */
  function clearMessages(): void {
    messages.value = [];
    globalError.value = null;
  }

  /** Set the sending lock */
  function setSending(value: boolean): void {
    isSending.value = value;
  }

  /** Set or clear global error */
  function setGlobalError(error: string | null): void {
    globalError.value = error;
  }

  return {
    // state
    messages,
    isSending,
    globalError,
    // getters
    lastMessage,
    messageCount,
    // actions
    addUserMessage,
    addAssistantPlaceholder,
    updateAssistantMessage,
    completeAssistantMessage,
    errorAssistantMessage,
    clearMessages,
    setSending,
    setGlobalError,
  };
});
