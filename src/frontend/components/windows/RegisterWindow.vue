<script setup lang="ts">
import LabelGrid from "../LabelGrid.vue";
import {closeWindow, openWindow} from "../../windowing.ts"
import {register} from "../../api.ts";
import {ref} from "vue";

const userName = ref<HTMLInputElement>();
const password = ref<HTMLInputElement>();
const confirmPassword = ref<HTMLInputElement>();

function openLogin(e: MouseEvent) {
  openWindow("login");
  closeWindow("register")
}

function registerClicked(e: MouseEvent) {
  const userNameValue = userName.value?.value.trim() ?? "";
  const passwordValue = password.value?.value.trim() ?? "";
  const confirmPasswordValue = confirmPassword.value?.value.trim() ?? "";

  if (userNameValue === "" || passwordValue === "" || confirmPasswordValue === "") {
    return;
  }

  if (passwordValue !== confirmPasswordValue) {
    return;
  }

  register(userNameValue, passwordValue);
}
</script>

<template>
  <LabelGrid class="root">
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

<style scoped>
root {
  width: 256pt;
}
</style>