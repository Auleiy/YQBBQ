<!-- message: MessageData -->

<script setup lang="ts">
import {ref} from "vue";

import * as windowing from "../../windowing";
import * as api from "../../api";
import * as toasts from "../../toasts.ts"
import * as session from "../../session";
import * as resulting from "../../../common/resulting";
import * as message from "../../../common/message";
import * as messages from "../../messages";
import type {MessageData} from "../../../common/message";

const content = ref<string>("");
const data = ref<message.MessageData>();

windowing.onWindowShow(() => {
  const args = windowing.popArg();
  const msg = args.get("message") as MessageData;
  data.value = msg;
  content.value = msg.content;
});

async function submitClicked() {
  const result = await messages.editMessage(data.value!.id, content.value);
  if (result) toasts.createToastPass("修改消息成功！", 3);
  else toasts.createToastError("修改消息失败", 3);

  windowing.closeWindow("edit")
}
</script>

<template>
  <div class="root">
    <span>消息内容：</span>
    <textarea rows="8" v-model="content"/>
    <button @click="submitClicked">确认</button>
  </div>
</template>

<style scoped>
.root {
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: 4pt;
}

textarea {
  flex: 1 1 auto;
  min-height: 4em;
}
</style>