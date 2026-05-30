<template>
  <div ref="scrollContainerRef" class="message-list">
    <div v-if="messages.length === 0" class="message-list__empty">
      <el-empty description="Start a conversation by typing a message below.">
        <template #image>
          <el-icon :size="64" color="var(--el-color-primary)"><ChatDotRound /></el-icon>
        </template>
      </el-empty>
    </div>

    <div v-else class="message-list__items">
      <MessageItem
        v-for="message in messages"
        :key="message.id"
        :message="message"
        @retry="$emit('retry')"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ChatDotRound } from '@element-plus/icons-vue';
import type { ChatMessage } from '@/types/chat';
import MessageItem from './MessageItem.vue';
import { useScrollToBottom } from '@/composables/useScrollToBottom';
import { computed } from 'vue';

const props = defineProps<{
  messages: ChatMessage[];
}>();

defineEmits<{
  retry: [];
}>();

const { scrollContainerRef, watchForScroll, scrollToBottom } = useScrollToBottom();

// Bind scrollContainerRef to template ref (vue-tsc template-ref detection workaround)
// eslint-disable-next-line @typescript-eslint/no-unused-expressions
void scrollContainerRef;

// Auto-scroll when messages change
const messageTrigger = computed(() => ({
  count: props.messages.length,
  lastContent: props.messages.length > 0
    ? props.messages[props.messages.length - 1].content
    : '',
}));

watchForScroll(messageTrigger);

// Scroll to bottom on mount
scrollToBottom(false);

defineExpose({ scrollToBottom });
</script>

<style scoped>
.message-list {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 8px 0;
}

.message-list__empty {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 300px;
}

.message-list__items {
  display: flex;
  flex-direction: column;
}
</style>
