<script setup lang="ts">
import HorizontalUserDisplayer from "./HorizontalUserDisplayer.vue";
import schoolLogo from "../assets/school-logo.png";

import {WindowSystem, WindowTemplates} from "../scripts/WindowSystem.ts";
import * as session from "../session";
import * as api from "../api.ts";
import * as resulting from "../../common/resulting";
import * as toasts from "../toasts"

const loggedUserData = session.loggedUserData;

document.documentElement.dataset.primaryTheme = "dark";

async function openLogin() {
  WindowSystem.OpenWindow(WindowTemplates.Login);
}
async function openRegister() {
  WindowSystem.OpenWindow(WindowTemplates.Register);
}
async function openLogout() {
  WindowSystem.OpenWindow(WindowTemplates.Logout);
}

async function Logout() {
  const result = await api.logout();
  if (result.success) {
    toasts.createToastPass(resulting.messages.logout_success, 3);
  } else {
    toasts.createToastError(resulting.messages[result.error!.error], 3);
  }

  await session.logout();
}
</script>

<template>
  <div class="top-bar">
    <div class="top-bar-title">
      <a class="link-no-underline top-header" href="/">
        <img class="inline-image" :src="schoolLogo" alt="logo"/>
        <span class="theme-header">燕桥中学·表白墙</span>
      </a>
    </div>
    <div class="top-bar-right">
      <div v-if="loggedUserData" class="horizontal-flex">
        <HorizontalUserDisplayer :data="loggedUserData!"/>
        <button class="text-button" @click="openLogout">退出登录</button>
      </div>
      <div v-else class="horizontal-flex">
        <button class="text-button" @click="openRegister">注册</button>
        <button class="text-button" @click="openLogin">登录</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.top-bar {
  background-color: var(--bg-3);
  padding: 0.5em 1em 0.65em 1em;

  justify-content: space-between;
  display: flex;
  align-items: center;
}

.top-header {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;

  font-size: 2em;
  font-weight: 900;
}
.top-bar-title {
  display: flex;
  align-items: center;
  gap: 8px;
}
.top-bar-right {
  display: flex;
  align-items: center;
  flex-direction: row-reverse;
  gap: 8px;
}

span.theme-header {
  color: transparent;
  background: linear-gradient(to right, var(--color-main), var(--color-darkest));
  background-clip: text;
}
</style>
