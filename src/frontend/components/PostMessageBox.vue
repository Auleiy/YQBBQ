<script setup lang="ts">
import Box from "./Box.vue";
import LabelGrid from "./LabelGrid.vue";

import {computed, ref} from "vue";

import * as resulting from "../../common/resulting"
import * as toasts from "../toasts"
import * as messages from "../messages"
import * as session from "../session"

const isPostDisabled = computed(() => session.remainingCooldown.value > 0)
const warnMessage = computed(() => {
  if (!session.loggedToken.value) return "请先登录！";

  if (!isPostDisabled.value) return "就绪！";

  if (session.remainingCooldown.value === 0.1)
    return `冷却中……`;
  else
    return `冷却中……剩余${(session.remainingCooldown.value / 1000).toFixed()}秒`;
});
const content = ref<string>("");
const anonymous = ref<boolean>(false);

async function post() {
  if (!session.loggedToken.value) {
    toasts.createToastWarning("请先登录！", 3);
    return;
  }

  if (isPostDisabled.value) {
    toasts.createToastWarning(warnMessage.value, 3);
    return;
  }

  if (content.value.trim() === "") {
    toasts.createToastError(resulting.messages.empty_content, 3);
    return;
  }

  const count = await messages.postMessage(content.value, anonymous.value);
  if (count >= 0) {
    toasts.createToastPass(resulting.messages.post_success, 3);
  }
}
</script>

<template>
  <Box>
    <LabelGrid>
      <span style="align-self: start">内容：</span>
      <textarea rows="8" v-model="content"/>
      <span>匿名：</span>
      <div class="split">
        <input class="checkbox nf" type="checkbox" v-model="anonymous">
        <button @click="post">发送</button>
      </div>
      <i/>
      <span style="text-align: right">{{ warnMessage }}</span>
    </LabelGrid>
  </Box>
</template>

<style scoped>
.split {
  display: grid;
  grid-template-columns: 1fr 2fr;
  align-items: center;
}

textarea {
  width: 100%;
  resize: none;

  background: var(--bg-1);
  border: 2pt solid var(--bg-3);

  outline: none;

  padding: 4pt 6pt 4pt 6pt;

  font-family: 'Noto Sans SC', 'Nerd Font', sans-serif;
  color: var(--text);
}

textarea:hover, textarea:focus {
  border-color: var(--color-hover);
}

textarea:active {
  border-color: var(--color-active);
}

.checkbox {
  margin: 0;

  outline: none;
  border: 2px solid var(--bg-3);
  background: var(--bg-1) none;
  padding: 0.15em 0.375em;

  appearance: none;
  position: relative;

  aspect-ratio: 1;
  width: 2.0875em;
}

.checkbox:hover {
  border-color: var(--color-hover);
}

.checkbox:active {
  border-color: var(--color-active);
}

.checkbox::before {
  position: absolute;
  content: "\eab2";
  color: transparent;
  font-size: 14pt;
  left: 3px;
  bottom: 1px;

  transition: color 0.1s;
}

.checkbox:checked::before {
  content: "\eab2";
  color: var(--color-hover);
}

.checkbox {
  appearance: none;
}
</style>