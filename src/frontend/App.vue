<script setup lang="ts">
import TopBar from './components/TopBar.vue'
import Box from "./components/Box.vue";
import Message from "./components/Message.vue";
import SendMessageBox from "./components/SendMessageBox.vue";
import Window from "./components/windows/Window.vue";
import RegisterWindow from "./components/windows/RegisterWindow.vue";
import LoginWindow from "./components/windows/LoginWindow.vue";
import ToastContainer from "./components/toast/ToastContainer.vue";
import LogoutWindow from "./components/windows/LogoutWindow.vue";

import {ref, onMounted} from "vue";

import * as Types from "../common/types";
import {getMessages} from "./api";
import {syncUserData} from "./session";

const messages = ref<Types.MessageData[]>([]);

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
