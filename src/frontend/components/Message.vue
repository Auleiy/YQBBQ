<script setup lang="ts">
import Box from "./Box.vue";

import {inject, type Ref, ref, watchEffect} from "vue";

import {AnonymousUser, type MessageData, type UserData} from "../../common/types";
import {getUserData} from "../api";
import LevelDisplayer from "./LevelDisplayer.vue";
import {dateToString} from "../../common/conv.ts";
import {isAdmin, titleAdmin} from "../../common/user.ts";
import TitleDisplayer from "./TitleDisplayer.vue";

const loggedUser = inject<Ref<UserData | null>>("loggedUser")!;

const props = defineProps<{
  data: MessageData;
}>();

const sender = ref(AnonymousUser);
const loaded = ref(false);

watchEffect(async () => {
  if (!props.data.anonymous)
    sender.value = (await getUserData(props.data.sender)).response!.userData;

  loaded.value = true;
});
</script>

<template>
  <Box>
    <div>
      <div class="information" v-if="loaded">
        <div name="sender-name" class="horizontal-flex">
          {{ sender.name }}
          <LevelDisplayer :level="sender.level"/>
          <TitleDisplayer :titles="sender.titles" />
        </div>
        <div name="time">{{ dateToString(data.create_time) }}</div>
        <div v-if="isAdmin(loggedUser)" name="op-only-sender-id" class="op-only">
          sender: {{ sender.id }}
        </div>

        <div v-if="isAdmin(loggedUser)" name="op-only-message-id" class="op-only">
          message: {{ data.id }}
        </div>

        <div v-if="isAdmin(loggedUser)" name="op-only-message-delete-user" class="op-only horizontal-flex interactable-color" style="gap: 0.1em;">
          <i class="nf nf-cod-trash"/>
          USER
        </div>
      </div>

      <div class="information" v-else>
        <div name="sender-name" class="horizontal-flex">
          加载中……
        </div>
      </div>

      <span>{{ data.content }}</span>

      <div class="operations">
        <div class="horizontal-flex interactable-color">
          <i class="nf nf-cod-thumbsup"/>
          <span>0</span>
        </div>
        <div class="horizontal-flex interactable-color">
          <i class="nf nf-cod-edit"/>
        </div>
        <div class="horizontal-flex interactable-color">
          <i class="nf nf-cod-trash"/>
        </div>
        <div class="horizontal-flex interactable-color">
          <i class="nf nf-cod-warning"/>
        </div>
      </div>
    </div>
  </Box>
</template>

<style scoped>
  div.information {
    display: flex;
    align-items: center;
    gap: 1em;
  }

  div.operations {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 1em;
  }

  div.horizontal-flex {
    display: flex;
    align-items: center;
    gap: 0.5em;
  }
</style>