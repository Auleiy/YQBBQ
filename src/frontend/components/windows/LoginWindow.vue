<script setup lang="ts">
import LabelGrid from "../LabelGrid.vue";

import { ref } from 'vue';

import { WindowSystem, WindowTemplates, WindowInstance } from "../../scripts/WindowSystem.ts"

import * as api from "../../api";
import * as toasts from "../../toasts"
import * as session from "../../session";
import * as resulting from "../../../common/resulting";

const props = defineProps<{
  window: WindowInstance
}>();

const userName = ref<HTMLInputElement>();
const password = ref<HTMLInputElement>();

function openRegister() {
  WindowSystem.OpenWindow(WindowTemplates.Register);
  WindowSystem.CloseWindow(props.window);
}

async function loginClicked() {
  const userNameValue = userName.value?.value.trim() ?? "";
  const passwordValue = password.value?.value.trim() ?? "";

  if (userNameValue === "") {
    toasts.createToastError(resulting.messages.empty_username, 3);
    return;
  }
  if (passwordValue === "") {
    toasts.createToastError(resulting.messages.empty_password, 3);
    return;
  }

  const result = await api.login(userNameValue, passwordValue);
  if (result.success) {
    await session.login(result.response!.token);
    toasts.createToastPass(resulting.messages.login_success, 3);
    WindowSystem.CloseWindow(props.window);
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

    <button @click="openRegister">注册</button>
    <button @click="loginClicked">登录</button>
  </LabelGrid>
</template>
