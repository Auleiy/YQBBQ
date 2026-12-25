<script setup lang="ts">
import { WindowSystem, WindowInstance } from "../../scripts/WindowSystem.ts"

const props = defineProps<{
  window: WindowInstance
}>();

async function confirmClicked() {
  await props.window.options.properties.onConfirm();
  WindowSystem.CloseWindow(props.window);
}
</script>

<template>
  <div class="root">
    <span>{{props.window.options.properties.label}}</span>
    <button @click="confirmClicked">确认</button>
  </div>
</template>

<style scoped>
.root {
  display: flex;
  flex-direction: column;
  gap: 4pt;
}
</style>