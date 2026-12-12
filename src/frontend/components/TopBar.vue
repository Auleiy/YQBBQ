<script setup lang="ts">
import schoolLogo from "../assets/school-logo.png";
import type {UserData} from "../../common/types.ts";
import {inject, type Ref} from "vue";
import {openWindow} from "../windowing.ts";

document.documentElement.dataset.primaryTheme = "dark";

const loggedUser = inject<Ref<UserData | null>>("loggedUser")!;

async function openLogin(e: MouseEvent) {
  openWindow("login")
}
async function openRegister(e: MouseEvent) {
  openWindow("register")
}
</script>

<template>
  <div class="top-bar">
    <div class="top-bar-left">
      <a class="link-no-underline top-header" href="/">
        <img class="inline-image" :src="schoolLogo" alt="logo" />
        <span class="theme-header">燕桥中学·表白墙</span>
      </a>
    </div>
    <div class="top-bar-right">
      <div v-if="loggedUser">{{ loggedUser.name }}</div>
      <div v-else>
        <button class="text-button" @click="openRegister">注册</button>
        <button class="text-button" @click="openLogin">登录</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.top-bar {
  background-color: var(--bg-2);
  padding: 0.5em 1em 0.65em 1em;

  justify-content: space-between;
  display: flex;
  align-items: center;

  font-size: 2em;
  font-weight: 900;
}

.top-header {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}
.top-bar-left {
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
