<script setup lang="ts">
import {onMounted, onUnmounted} from "vue";

import {deleteToast, type ToastData} from "../../toasts.ts";

const props = defineProps<{
  data: ToastData
}>();

const emit = defineEmits<{
  done: []
}>();

let timer = 0;

function hide() {
  deleteToast(props.data);
}

onMounted(() => {
  timer = window.setTimeout(() => emit("done"), props.data.duration * 1000);
});

onUnmounted(() => {
  clearTimeout(timer);
});
</script>

<template>
  <div class="toast" @mouseenter="hide">
    <div class="content">
      <i :class="`nf ${data.icon}`"/>
      &nbsp;
      <span name="text">{{data.message}}</span>
    </div>
    <div class="progress-bar" :style="{animationDuration: `${data.duration}s`}"/>
  </div>
</template>

<!--suppress CssUnusedSymbol -->
<style scoped>
.toast {
  background-color: var(--bg-3);
  border: 2px solid var(--color-inactive);
  border-right: none;
  pointer-events: auto;
  box-shadow: 0 0 0.5em 0 rgba(0, 0, 0, 0.5);
  width: fit-content;
}

.content {
  padding: 0.3em 0.6em 0.3em 0.6em;
}

.progress-bar {
  height: 0.2em;
  background-color: var(--color-active);
  margin-left: auto;
  animation-name: yqbbq-toast-progress;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}

@keyframes yqbbq-toast-progress {
  from {
    width: 100%;
  }
  to {
    width: 0;
  }
}

.toast-enter-from,
.toast-leave-to {
  transform: translateX(100%);
  opacity: 0;
}

.toast-enter-active,
.toast-leave-active {
  transition: transform .3s ease, opacity .3s ease;
}

.toast-enter-to,
.toast-leave-from {
  transform: none;
  opacity: 1;
}

.toast-leave-active {
  position: absolute;
  top: auto;
  right: 0;
}

.toast-move {
  transition: transform .3s ease;
}
</style>
