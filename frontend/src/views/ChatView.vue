<template>
  <ChatContainer
    :messages="messages"
    :is-sending="isSending"
    :global-error="globalError"
    :message-count="messages.length"
    @send="handleSend"
    @clear="handleClear"
    @dismiss-error="handleDismissError"
    @retry="handleRetry"
  />
</template>

<script setup lang="ts">
import ChatContainer from '@/components/chat/ChatContainer.vue';
import { useChat } from '@/composables/useChat';

/**
 * ChatView — the wiring layer.
 *
 * This component's sole responsibility is to instantiate the useChat composable
 * and wire its reactive state and actions to the presentational ChatContainer.
 * ZERO business logic lives here.
 */
const {
  messages,
  isSending,
  globalError,
  send,
  clearConversation,
  retryLastMessage,
} = useChat();

function handleSend(content: string): void {
  send(content);
}

function handleClear(): void {
  clearConversation();
}

function handleDismissError(): void {
  // Error banner dismissed — the store will clear on next send
}

function handleRetry(): void {
  retryLastMessage();
}
</script>
