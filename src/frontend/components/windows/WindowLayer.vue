<script setup lang="ts">
import Window from "./Window.vue";

import { provide } from 'vue';

import { WindowSystem } from "../../scripts/WindowSystem.ts";

provide('windowSystem', WindowSystem)
</script>

<template>
  <TransitionGroup name="window" tag="div">
    <Window v-for="win in WindowSystem.Windows" :key="win.id" :window="win"/>
  </TransitionGroup>
</template>

<style scoped>

</style>