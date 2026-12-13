<script setup lang="ts">
import Toast from "./Toast.vue";

import * as toast from "../../toasts.ts";
</script>

<template>
  <TransitionGroup tag="div" name="toast" class="toast-container">
    <Toast
        v-for="d in toast.toasts.values()"
        :key="d.id"
        :data="d"
        @done="toast.deleteToast(d)"
    />
  </TransitionGroup>
</template>

<!--suppress CssUnusedSymbol -->
<style scoped>
.toast-container {
  z-index: 1;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;

  pointer-events: none;
}

.toast-container > :deep(.toast) {
  margin-left: auto;
  margin-bottom: 0.3em;
}
</style>
