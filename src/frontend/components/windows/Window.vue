<script setup lang="ts">
import { WindowSystem, WindowInstance } from "../../scripts/WindowSystem.ts";

const props = defineProps<{
  window: WindowInstance
}>();
</script>

<template>
  <div class="background" ref="background">
    <div class="client" ref="client" :style="{
        left: window.x.toString(),
        top: window.y.toString(),
        width: window.width.toString(),
        height: window.height.toString(),
        transform: window.transform,
        zIndex: window.order}">
      <div class="top-bar">
        <div class="top-bar-title">
          <span>{{window.options.title}}</span>
        </div>
        <div class="top-bar-right">
          <button class="text-button" @click="WindowSystem.CloseWindow(window)"><i class="nf nf-cod-close"/></button>
        </div>
      </div>

      <div class="content">
        <component :is="window.options.component" :window="window"/>
      </div>
    </div>
  </div>
</template>

<!--suppress CssUnusedSymbol -->
<style scoped>
.background {
  background: #0000001F;
  backdrop-filter: blur(2px);

  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;
}

.client {
  background: var(--bg-2);

  position: absolute;
  max-width: 90vw;
  max-height: 90vh;

  padding: 4pt;
  border-radius: 4pt;

  box-shadow: 0 0 8pt -2pt black;

  display: flex;
  flex-direction: column;
}

.content {
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  padding: 4pt;

  display: flex;
  flex-direction: column;
}

.top-bar {
  background: var(--bg-3);
  margin: -4pt -4pt 4pt -4pt;
  border-radius: 4pt;
  padding: 4pt;
  position: relative;
  justify-content: flex-end;
  display: flex;
  align-items: center;
}

.top-bar-title {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
}

.top-bar-right {
  display: flex;
  align-items: center;
  flex-direction: row-reverse;
  gap: 8px;
}

.window-enter-active,
.window-leave-active {
  transition: opacity 0.25s ease-out;
}
.window-enter-active .client,
.window-leave-active .client {
  transition: translate 0.25s ease-out, opacity 0.25s ease-out;
}
.window-enter-from,
.window-leave-to { opacity: 0; }
.window-enter-from .client { translate: 0 -1em; }
.window-leave-to .client   { translate: 0 1em; }
</style>