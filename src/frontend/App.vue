<script setup lang="ts">
import TopBar from './components/TopBar.vue'
import Box from "./components/Box.vue";
import Message from "./components/Message.vue";
import PostMessageBox from "./components/PostMessageBox.vue";
import Window from "./components/windows/Window.vue";
import RegisterWindow from "./components/windows/RegisterWindow.vue";
import LoginWindow from "./components/windows/LoginWindow.vue";
import ToastContainer from "./components/toast/ToastContainer.vue";
import LogoutWindow from "./components/windows/LogoutWindow.vue";

import {ref, onMounted} from "vue";

import * as messages from "./messages";
import * as session from "./session";

const msg = messages.messages;

const loading = ref<HTMLElement | null>(null);
const finished = ref<boolean>(false);
let observer: IntersectionObserver;

const loadCount: number = 20;

onMounted(async () => {
  await session.syncUserData();

  observer = new IntersectionObserver(async (entries) => {
    if (entries[0].isIntersecting && !messages.loadingBusy) {
      const result = await messages.loadNextMessages(loadCount);
      if (result < loadCount)
        finished.value = true;
    }
  }, { threshold: 0.5 })

  observer.observe(loading.value!)
});
</script>

<template>
  <TopBar/>

  <PostMessageBox/>

  <Box>
    <Message v-for="m in msg" :key="m.id" :data="m" />
  </Box>
  <span ref="loading" class="loading" v-if="!finished">加载中……</span>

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

<style scoped>
.loading {
  display: block;
  text-align: center;
  color: var(--color-inactive);
  font-size: 1.25em;
  animation: loading-animation 1s infinite ease-in-out;
  height: 24pt;
}

@keyframes loading-animation {
  0% {
    font-size: 125%;
  }
  50% {
    font-size: 150%;
  }
  100% {
    font-size: 125%;
  }
}
</style>