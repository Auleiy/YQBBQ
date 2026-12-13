<script setup lang="ts">

const props = defineProps<{
  split: string,
  gap: string
}>();
</script>

<template>
  <div class="split" :style="{ gridTemplateColumns: split, gridGap: gap }">
    <slot/>
  </div>
</template>

<style scoped>
.split {
  display: grid;
  align-items: center;
}
</style>