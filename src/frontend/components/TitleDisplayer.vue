<script setup lang="ts">
  import {getTitle} from "../../common/user.ts";

  const props = defineProps<{
    titles: number[];
  }>();
</script>

<template>
  <div class="horizontal">
    <span class="title" v-for="tid in titles" :style="{ '--color': getTitle(tid).color }">{{ getTitle(tid).name }}</span>
  </div>
</template>

<style scoped>
.horizontal {
  display: flex;
  align-items: center;
  gap: 2pt;
}

.level {
  --color: var(--level-0);

  font-size: 75%;

  padding: 1px 3pt 1px 3pt;
  border-radius: 2pt;

  user-select: none;

  color: var(--bg-1);
  background: var(--color);
}

.title {
  --color: var(--level-0);

  font-size: 75%;

  padding: 0 2pt 0 2pt;
  border-radius: 3pt;
  border-width: 1pt;
  border-style: solid;
  border-color: var(--color);
  color: var(--color);

  user-select: none;
}
</style>