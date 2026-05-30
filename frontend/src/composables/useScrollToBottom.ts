import { ref, watch, nextTick, type Ref } from 'vue';

/**
 * Auto-scroll behavior for the message list.
 *
 * Automatically scrolls to the bottom when new messages arrive,
 * but only if the user is already near the bottom (not reading history).
 *
 * @returns scrollContainerRef — template ref to attach to the scrollable element
 * @returns scrollToBottom — manual scroll trigger
 */
export function useScrollToBottom() {
  const scrollContainerRef = ref<HTMLElement | null>(null);

  /** Threshold in pixels — if scrolled above this, auto-scroll is paused */
  const SCROLL_THRESHOLD = 100;

  /** Check if the user is near the bottom of the scroll container */
  function isNearBottom(): boolean {
    const el = scrollContainerRef.value;
    if (!el) return true;
    const { scrollTop, scrollHeight, clientHeight } = el;
    return scrollHeight - scrollTop - clientHeight < SCROLL_THRESHOLD;
  }

  /** Scroll the container to the bottom smoothly */
  function scrollToBottom(smooth = true): void {
    const el = scrollContainerRef.value;
    if (!el) return;

    nextTick(() => {
      requestAnimationFrame(() => {
        el.scrollTo({
          top: el.scrollHeight,
          behavior: smooth ? 'smooth' : 'instant',
        });
      });
    });
  }

  /**
   * Watch a trigger value (e.g., message count) and auto-scroll
   * when it changes, if the user is near the bottom.
   */
  function watchForScroll(trigger: Ref<unknown>): void {
    watch(
      trigger,
      () => {
        if (isNearBottom()) {
          scrollToBottom();
        }
      },
      { deep: true },
    );
  }

  return {
    scrollContainerRef,
    scrollToBottom,
    isNearBottom,
    watchForScroll,
  };
}
