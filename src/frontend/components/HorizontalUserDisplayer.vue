<script setup lang="ts">
import LevelDisplayer from "./LevelDisplayer.vue";
import TitleDisplayer from "./TitleDisplayer.vue";

import * as user from "../../common/user";

const props = defineProps<{
  data: user.UserData;
}>();
</script>

<template>
  <div class="horizontal-flex">
    <span>{{ data.name }}</span>
    <LevelDisplayer :level="data.level"/>
    <TitleDisplayer :titles="data.titles" />
  </div>
</template>