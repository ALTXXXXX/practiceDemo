<template>
  <div class="chat-container">
    <!-- Header -->
    <header class="chat-header">
      <div class="chat-header__left">
        <el-icon :size="20" color="var(--el-color-primary)"><ChatDotRound /></el-icon>
        <h1 class="chat-header__title">{{ title }}</h1>
      </div>
      <div class="chat-header__right">
        <el-button
          v-if="messageCount > 0"
          text
          size="small"
          :icon="Delete"
          @click="handleClear"
        >
          Clear
        </el-button>
      </div>
    </header>

    <!-- Error Banner -->
    <ErrorBanner
      :message="globalError"
      @dismiss="$emit('dismissError')"
    />

    <!-- Message List -->
    <MessageList
      :messages="messages"
      @retry="$emit('retry')"
    />

    <!-- Input -->
    <ChatInput
      :disabled="isSending"
      @send="$emit('send', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import { ChatDotRound, Delete } from '@element-plus/icons-vue';
import type { ChatMessage } from '@/types/chat';
import { APP_TITLE } from '@/constants';
import ErrorBanner from '@/components/common/ErrorBanner.vue';
import MessageList from './MessageList.vue';
import ChatInput from './ChatInput.vue';

withDefaults(
  defineProps<{
    messages: ChatMessage[];
    isSending: boolean;
    globalError: string | null;
    title?: string;
    messageCount: number;
  }>(),
  {
    title: APP_TITLE,
  },
);

const emit = defineEmits<{
  send: [content: string];
  clear: [];
  dismissError: [];
  retry: [];
}>();

function handleClear(): void {
  emit('clear');
}
</script>

<style scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  max-height: 100vh;
  background-color: var(--el-bg-color);
}

/* ── Header ── */
.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 20px;
  border-bottom: 1px solid var(--el-border-color-light);
  background-color: var(--el-bg-color);
  flex-shrink: 0;
}

.chat-header__left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.chat-header__title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.chat-header__right {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
