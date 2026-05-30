import { createRouter, createWebHashHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'chat',
    component: () => import('@/views/ChatView.vue'),
    meta: {
      title: 'AI Chat Agent',
    },
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

// Update document title on route change
router.afterEach((to) => {
  const title = (to.meta.title as string) || 'AI Chat Agent';
  document.title = title;
});

export default router;
