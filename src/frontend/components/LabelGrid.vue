<script setup lang="ts">

import Box from "./Box.vue";
</script>

<template>
  <div class="grid">
    <slot/>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.5em;
  align-items: center;
  width: 100%;
}
</style>