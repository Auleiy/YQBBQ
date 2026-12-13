<script setup lang="ts">
import {closeWindow, isWindowVisible, provideWindowContext} from "../../windowing";

const props = withDefaults(defineProps<{
  title?: string;
  wid: string;
  width?: string;
  height?: string;
}>(), {
  title: "Window",
  width: "fit-content",
  height: "fit-content",
});

provideWindowContext(props.wid);
</script>

<template>
  <Transition name="window">
    <div v-if="isWindowVisible(wid)" class="background" ref="background">
      <div class="client" ref="client" :style="{ width: props.width, height: props.height }">
        <div class="top-bar">
          <div class="top-bar-left">
            <span>{{props.title}}</span>
          </div>
          <div class="top-bar-right">
            <button class="text-button" @click="closeWindow(wid)"><i class="nf nf-cod-close"/></button>
          </div>
        </div>

        <div class="content">
          <slot/>
        </div>
      </div>
    </div>
  </Transition>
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

  width: fit-content;
  height: fit-content;
  max-width: 92vw;
  max-height: 92vh;

  padding: 8pt 8pt 8pt 8pt;
  border-radius: 4pt;

  box-shadow: 0 0 8pt -2pt black;

  display: flex;
  flex-direction: column;
}

.content {
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;

  display: flex;
  flex-direction: column;
}

.top-bar {
  justify-content: space-between;
  display: flex;
  align-items: center;
}

.top-bar-left {
  display: flex;
  align-items: center;
  gap: 8px;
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
  transition: transform 0.25s ease-out, opacity 0.25s ease-out;
}
.window-enter-from,
.window-leave-to { opacity: 0; }
.window-enter-from .client { transform: translateY(-1em); }
.window-leave-to .client   { transform: translateY(1em); }
</style>