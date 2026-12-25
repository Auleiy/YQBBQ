<script setup lang="ts">
import BrightBox from "./BrightBox.vue";
import HorizontalUserDisplayer from "./HorizontalUserDisplayer.vue";

import {computed, ref, watchEffect} from "vue";

import DOMPurify from "dompurify";

import * as message from "../../common/message.ts";
import * as conv from "../../common/conv";
import * as common_user from "../../common/user";
import * as session from "../session";
import * as user from "../user";
import {WindowSystem, WindowTemplates} from "../scripts/WindowSystem.ts";

const props = defineProps<{
  data: message.MessageData;
}>();

const sender = ref(common_user.AnonymousUser);
const loaded = ref(false);
const isAdmin = computed(() => {
  const loggedUserData = session.loggedUserData.value;
  return loggedUserData !== null && common_user.isAdmin(loggedUserData.titles);
});
const operable = computed(() => isAdmin.value || sender.value.id === session.loggedUserData.value?.id);
const edited = computed(() => conv.toDate(props.data.last_edit_time).getTime() > 0)

const contentHtml = computed(() => DOMPurify.sanitize(props.data.content));

watchEffect(async () => {
  if (!props.data.anonymous)
    sender.value = (await user.getUserData(props.data.sender)).response!.userData;

  loaded.value = true;
});

async function editMessage() {
  WindowSystem.OpenWindow(WindowTemplates.EditMessage(props.data));
}

async function deleteMessage() {
  WindowSystem.OpenWindow(WindowTemplates.DeleteMessage(props.data));
}
</script>

<template>
  <BrightBox>
    <div class="horizontal-flex">
      <span class="information" v-if="loaded">
        <HorizontalUserDisplayer :data="sender"/>
      </span>
      <span class="information" v-else>
        加载中……
      </span>

      <span>{{ conv.dateToString(data.create_time) }}</span>
      <span v-if="isAdmin" name="op-only-sender-id" class="op-only">sender: {{ sender.id }}</span>
      <span v-if="isAdmin" name="op-only-message-id" class="op-only">message: {{ data.id }}</span>
      <span v-if="isAdmin" name="op-only-message-delete-user" class="op-only horizontal-flex interactable-color" style="gap: 0.1em;">
        <i class="nf nf-cod-trash"/>USER
      </span>
    </div>

    <div class="content" v-html="contentHtml"/>

    <span v-if="edited" class="darken">编辑于{{ conv.dateToString(data.last_edit_time) }}</span>

    <div class="operations">
      <div v-if="operable" class="horizontal-flex interactable-color" @click="editMessage">
        <i class="nf nf-cod-edit"/>
      </div>
      <div v-if="operable" class="horizontal-flex interactable-color" @click="deleteMessage">
        <i class="nf nf-cod-trash"/>
      </div>
      <div class="horizontal-flex interactable-color">
        <i class="nf nf-cod-thumbsup"/>
        <span>0</span>
      </div>
      <div class="horizontal-flex interactable-color">
        <i class="nf nf-cod-warning"/>
      </div>
    </div>
  </BrightBox>
</template>


<!--suppress CssUnusedSymbol -->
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

div.content {
  overflow-wrap: anywhere;
}

div.content :deep(img) {
  max-width: 100%;
  height: auto;
}

.darken {
  color: var(--color-inactive);
  font-size: 75%;
}
</style>