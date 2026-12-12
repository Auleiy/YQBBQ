<script setup lang="ts">
import LevelDisplayer from "./LevelDisplayer.vue";
import TitleDisplayer from "./TitleDisplayer.vue";
import type {UserData} from "../../common/types.ts";

const props = defineProps<{
  data: UserData;
}>();
</script>

<template>
  <div class="horizontal-flex">
    <span>{{ data.name }}</span>
    <LevelDisplayer :level="data.level"/>
    <TitleDisplayer :titles="data.titles" />
  </div>
</template>