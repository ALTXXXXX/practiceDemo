<template>
  <div id="app-root">
    <router-view />
  </div>
</template>

<script setup lang="ts">
// Root component — only provides the router-view shell.
// All layout logic belongs to view/component tree below.
</script>

<style>
/* ── Global Reset ── */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html,
body {
  height: 100%;
  overflow: hidden;
}

body {
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    'Helvetica Neue',
    Arial,
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: var(--el-bg-color);
  color: var(--el-text-color-primary);
}

#app {
  height: 100%;
}

#app-root {
  height: 100%;
}
</style>
