<template>
  <div class="chat-input">
    <div class="chat-input__wrapper">
      <el-input
        v-model="inputText"
        type="textarea"
        :rows="1"
        :autosize="{ minRows: 1, maxRows: 4 }"
        :placeholder="placeholder"
        :disabled="disabled"
        :maxlength="maxLength"
        show-word-limit
        resize="none"
        @keydown="handleKeydown"
      />
      <el-button
        type="primary"
        :disabled="disabled || !inputText.trim()"
        :loading="disabled"
        class="send-btn"
        @click="handleSend"
      >
        <el-icon v-if="!disabled"><Promotion /></el-icon>
        <span v-if="!disabled">Send</span>
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Promotion } from '@element-plus/icons-vue';
import { INPUT_PLACEHOLDER, MAX_INPUT_LENGTH } from '@/constants';

const props = withDefaults(
  defineProps<{
    disabled: boolean;
    placeholder?: string;
    maxLength?: number;
  }>(),
  {
    placeholder: INPUT_PLACEHOLDER,
    maxLength: MAX_INPUT_LENGTH,
  },
);

const emit = defineEmits<{
  send: [content: string];
}>();

const inputText = ref('');

function handleSend(): void {
  const trimmed = inputText.value.trim();
  if (!trimmed) return;
  emit('send', trimmed);
  inputText.value = '';
}

function handleKeydown(event: KeyboardEvent): void {
  // Enter sends, Shift+Enter inserts newline
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    handleSend();
  }
}
</script>

<style scoped>
.chat-input {
  padding: 12px 20px;
  border-top: 1px solid var(--el-border-color-light);
  background-color: var(--el-bg-color);
}

.chat-input__wrapper {
  display: flex;
  gap: 12px;
  align-items: flex-end;
  max-width: 900px;
  margin: 0 auto;
}

.chat-input__wrapper :deep(.el-textarea__inner) {
  font-size: 14px;
  line-height: 1.5;
}

.send-btn {
  flex-shrink: 0;
  height: 40px;
}
</style>
