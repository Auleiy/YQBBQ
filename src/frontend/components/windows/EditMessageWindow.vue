<!-- message: MessageData -->

<script setup lang="ts">
import {ref} from "vue";

import * as windowing from "../../windowing";
import * as toasts from "../../toasts.ts"
import * as message from "../../../common/message";
import * as messages from "../../messages";
import * as resulting from "../../../common/resulting";

const content = ref<string>("");
const data = ref<message.MessageData>();

windowing.onWindowShow(() => {
  const args = windowing.popArg();
  const msg = args.get("message") as message.MessageData;
  data.value = msg;
  content.value = msg.content;
});

async function submitClicked() {
  if (content.value === "") {
    toasts.createToastWarning(resulting.messages.empty_content, 3);
    return;
  }
  if (content.value === data.value!.content) {
    toasts.createToastWarning(resulting.messages.content_not_changed, 3);
    return;
  }

  const result = await messages.editMessage(data.value!.id, content.value);
  if (result) toasts.createToastPass(resulting.messages.edit_success, 3);
  else toasts.createToastError(resulting.messages.edit_failed_no_reason, 3);

  windowing.closeWindow("editMessage")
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