<script setup lang="ts">
import {ref} from "vue";

import * as windowing from "../../windowing";
import * as toasts from "../../toasts"
import * as messages from "../../messages";
import * as message from "../../../common/message";

const data = ref<message.MessageData>();

windowing.onWindowShow(() => {
  const args = windowing.popArg();
  data.value = args.get("message") as message.MessageData;
});

async function deleteMessageClicked() {
  await messages.deleteMessage(data.value!.id);
  toasts.createToastPass("删除消息成功！", 3);
  windowing.closeWindow("deleteMessage");
}
</script>

<template>
  <div class="root">
    <span>你真的要删除这个消息吗？</span>
    <button @click="deleteMessageClicked">真的</button>
  </div>
</template>

<style scoped>
.root {
  width: 256pt;

  display: flex;
  flex-direction: column;
  gap: 4pt;
}
</style>