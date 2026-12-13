<script setup lang="ts">
import Box from "./Box.vue";
import LabelGrid from "./LabelGrid.vue";
import {ref} from "vue";

const message = ref("");
</script>

<template>
  <Box>
    <LabelGrid>
      <span style="align-self: start">内容：</span>
      <textarea rows="8"/>
      <span>匿名：</span>
      <div class="split">
        <input class="checkbox nf" type="checkbox">
        <span>{{ message }}</span>
        <button>发送</button>
      </div>
    </LabelGrid>
  </Box>
</template>

<style scoped>
.split {
  display: grid;
  grid-template-columns: 1fr 1fr 2fr;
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