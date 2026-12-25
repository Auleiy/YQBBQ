<!-- message: MessageData -->

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";

import * as toasts from "../../toasts.ts"
import * as messages from "../../messages";
import * as resulting from "../../../common/resulting";

import { WindowSystem, WindowInstance } from "../../scripts/WindowSystem.ts"
import type {MessageData} from "../../../common/message";

const props = defineProps<{
  window: WindowInstance
}>();

const content = ref<string>("");
const data = computed<MessageData>(() => props.window.options.properties.message);

onMounted(() => {
  content.value = data.value.content;
})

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

  WindowSystem.CloseWindow(props.window);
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

  display: flex;
  flex-direction: column;
  gap: 4pt;
}

textarea {
  flex: 1 1 auto;
  min-height: 4em;
}
</style>