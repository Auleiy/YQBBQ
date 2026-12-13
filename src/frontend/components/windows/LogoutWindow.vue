<script setup lang="ts">
import * as windowing from "../../windowing";
import * as api from "../../api";
import * as toasts from "../../toasts.ts"
import * as session from "../../session";
import * as resulting from "../../../common/resulting";

async function logoutClicked(e: MouseEvent) {
  const result = await api.logout();
  if (result.success) {
    toasts.createToastPass(resulting.messages.logout_success, 3);
  } else {
    toasts.createToastError(resulting.messages[result.error!.error], 3);
  }

  await session.logout();
  windowing.closeWindow("logout");
}
</script>

<template>
  <div class="root">
    <span>你真的要退出登录吗？需要再输入一次密码诶！</span>
    <button @click="logoutClicked">真的</button>
  </div>
</template>

<style scoped>
.root {
  width: 256pt;

  display: flex;
  flex-direction: column;
  gap: 4pt;
}
</style>