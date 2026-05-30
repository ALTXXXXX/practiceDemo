<template>
  <Transition name="banner-fade">
    <div v-if="message" class="error-banner">
      <el-alert
        :title="message"
        type="error"
        :closable="true"
        show-icon
        @close="$emit('dismiss')"
      />
    </div>
  </Transition>
</template>

<script setup lang="ts">
defineProps<{
  message: string | null;
}>();

defineEmits<{
  dismiss: [];
}>();
</script>

<style scoped>
.error-banner {
  padding: 8px 20px 0;
  max-width: 900px;
  margin: 0 auto;
  width: 100%;
}

.banner-fade-enter-active,
.banner-fade-leave-active {
  transition: all 0.3s ease;
}

.banner-fade-enter-from,
.banner-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
