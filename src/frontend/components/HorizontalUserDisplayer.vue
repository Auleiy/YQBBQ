<script setup lang="ts">
import LevelDisplayer from "./LevelDisplayer.vue";
import TitleDisplayer from "./TitleDisplayer.vue";

import * as user from "../../common/user";
import {computed} from "vue";

const props = defineProps<{
  data: user.UserData;
}>();

const displayLevel = computed(() => props.data.level >= 0); // not anonymous
const displayTitle = computed(() => props.data.titles.length > 0);
</script>

<template>
  <div class="horizontal-flex">
    <span>{{ data.name }}</span>
    <LevelDisplayer v-if="displayLevel" :level="data.level"/>
    <TitleDisplayer v-if="displayTitle" :titles="data.titles" />
  </div>
</template>