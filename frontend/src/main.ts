import { createApp } from 'vue';
import { createPinia } from 'pinia';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import App from './App.vue';
import router from './router';

const app = createApp(App);

// Pinia — state management
app.use(createPinia());

// Vue Router
app.use(router);

// Element Plus — UI component library
app.use(ElementPlus);

app.mount('#app');
