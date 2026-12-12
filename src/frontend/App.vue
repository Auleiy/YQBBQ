<script setup lang="ts">
import TopBar from './components/TopBar.vue'
import Box from "./components/Box.vue";
import Message from "./components/Message.vue";

import * as Types from "../common/types";
import {ref, onMounted, provide} from "vue";
import {getMessages} from "./api";
import SendMessageBox from "./components/SendMessageBox.vue";
import type {UserData} from "../common/types";
import Window from "./components/windows/Window.vue";
import RegisterWindow from "./components/windows/RegisterWindow.vue";
import LoginWindow from "./components/windows/LoginWindow.vue";
import ToastContainer from "./components/toast/ToastContainer.vue";
import {syncUserData} from "./session";
import LogoutWindow from "./components/windows/LogoutWindow.vue";

const messages = ref<Types.MessageData[]>([]);
const loggedUser = ref<UserData | null>(null);

provide("loggedUser", loggedUser);

onMounted(async () => {
  await syncUserData();
  messages.value = (await getMessages()).response!.messages;
});
</script>

<template>
  <TopBar/>

  <SendMessageBox/>

  <Box>
    <Message v-for="m in messages" :key="m.id" :data="m" />
  </Box>

  <Window title="注册" wid="register">
    <RegisterWindow/>
  </Window>
  <Window title="登录" wid="login">
    <LoginWindow/>
  </Window>
  <Window title="退出登录" wid="logout">
    <LogoutWindow/>
  </Window>

  <ToastContainer/>
</template>
