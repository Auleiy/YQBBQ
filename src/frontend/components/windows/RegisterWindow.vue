<script setup lang="ts">
import LabelGrid from "../LabelGrid.vue";

import { ref } from "vue";

import { WindowSystem, WindowTemplates, WindowInstance } from "../../scripts/WindowSystem.ts"
import * as api from "../../api";
import * as resulting from "../../../common/resulting.ts";
import * as toasts from "../../toasts.ts";

const props = defineProps<{
  window: WindowInstance
}>();

const userName = ref<HTMLInputElement>();
const password = ref<HTMLInputElement>();
const confirmPassword = ref<HTMLInputElement>();

function openLogin() {
  WindowSystem.OpenWindow(WindowTemplates.Login);
  WindowSystem.CloseWindow(props.window);
}

async function registerClicked() {
  const userNameValue = userName.value?.value.trim() ?? "";
  const passwordValue = password.value?.value.trim() ?? "";
  const confirmPasswordValue = confirmPassword.value?.value.trim() ?? "";

  if (userNameValue === "") {
    toasts.createToastError(resulting.messages.empty_username, 3);
    return;
  }
  if (passwordValue === "") {
    toasts.createToastError(resulting.messages.empty_password, 3);
    return;
  }
  if (confirmPasswordValue === "") {
    toasts.createToastError(resulting.messages.empty_confirm_password, 3);
    return;
  }
  if (passwordValue !== confirmPasswordValue) {
    toasts.createToastError(resulting.messages.password_confirm_mismatch, 3);
    return;
  }

  const result = await api.register(userNameValue, passwordValue);
  if (result.success) {
    toasts.createToastPass(resulting.messages.register_success, 3);
    WindowSystem.CloseWindow(props.window);
    WindowSystem.OpenWindow(WindowTemplates.Login);
    return;
  }

  toasts.createToastError(resulting.messages[result.error!.error], 3);
}
</script>

<template>
  <LabelGrid>
    <span>用户名：</span>
    <input type="text" ref="userName">
    <span>密码：</span>
    <input type="password" ref="password">
    <span>确认密码：</span>
    <input type="password" ref="confirmPassword">

    <button @click="openLogin">登录</button>
    <button @click="registerClicked">注册</button>
  </LabelGrid>
</template>