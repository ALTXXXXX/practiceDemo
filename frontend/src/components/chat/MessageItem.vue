<template>
  <div class="message-item" :class="[`message-item--${message.role}`, `message-item--${message.status}`]">
    <!-- Avatar -->
    <div class="message-avatar">
      <el-avatar :size="36" :icon="message.role === 'user' ? UserFilled : Cpu" />
    </div>

    <!-- Content -->
    <div class="message-body">
      <div class="message-header">
        <span class="message-role">{{ message.role === 'user' ? 'You' : 'AI Agent' }}</span>
        <span class="message-time">{{ formattedTime }}</span>
      </div>

      <div class="message-content">
        <!-- Thinking state -->
        <ThinkingIndicator v-if="message.status === 'thinking'" />

        <!-- Error state -->
        <div v-else-if="message.status === 'error'" class="message-error">
          <el-icon class="error-icon"><WarningFilled /></el-icon>
          <span>{{ message.content }}</span>
          <el-button
            size="small"
            type="primary"
            text
            class="retry-btn"
            @click="$emit('retry')"
          >
            Retry
          </el-button>
        </div>

        <!-- Normal content -->
        <p v-else class="message-text">{{ message.content }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { UserFilled, Cpu, WarningFilled } from '@element-plus/icons-vue';
import type { ChatMessage } from '@/types/chat';
import ThinkingIndicator from './ThinkingIndicator.vue';

const props = defineProps<{
  message: ChatMessage;
}>();

defineEmits<{
  retry: [];
}>();

const formattedTime = computed(() => {
  const date = new Date(props.message.timestamp);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
});
</script>

<style scoped>
.message-item {
  display: flex;
  gap: 12px;
  padding: 16px 20px;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ── User message (right-aligned) ── */
.message-item--user {
  flex-direction: row-reverse;
}

.message-item--user .message-body {
  align-items: flex-end;
  text-align: right;
}

.message-item--user .message-header {
  flex-direction: row-reverse;
}

.message-item--user .message-content {
  background-color: var(--el-color-primary);
  color: #fff;
  border-radius: 16px 4px 16px 16px;
}

/* ── Assistant message (left-aligned) ── */
.message-item--assistant .message-content {
  background-color: var(--el-fill-color);
  border-radius: 4px 16px 16px 16px;
}

/* ── Message body ── */
.message-body {
  display: flex;
  flex-direction: column;
  max-width: 70%;
  min-width: 120px;
}

.message-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.message-role {
  font-size: 13px;
  font-weight: 600;
  color: var(--el-text-color-regular);
}

.message-time {
  font-size: 11px;
  color: var(--el-text-color-placeholder);
}

.message-content {
  padding: 10px 16px;
  line-height: 1.6;
}

.message-text {
  margin: 0;
  font-size: 14px;
  white-space: pre-wrap;
  word-break: break-word;
}

/* ── Error state ── */
.message-error {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--el-color-danger);
  font-size: 14px;
}

.message-error .error-icon {
  flex-shrink: 0;
}

.retry-btn {
  margin-left: 4px;
}

/* ── Avatar ── */
.message-avatar {
  flex-shrink: 0;
}
</style>
