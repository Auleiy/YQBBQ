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
import EditMessageWindow from "./components/windows/EditMessageWindow.vue";

import {ref, onMounted, onUnmounted} from "vue";

import * as messages from "./messages";
import * as session from "./session";
import HorizontalSplit from "./components/HorizontalSplit.vue";
import DeleteMessageWindow from "./components/windows/DeleteMessageWindow.vue";

const msg = messages.messages;

const loading = ref<HTMLElement | null>(null);
const finished = ref<boolean>(false);
const isPortrait = ref(false);
let observer: IntersectionObserver;
let mediaQuery: MediaQueryList

const loadCount: number = 20;

onMounted(async () => {
  mediaQuery = window.matchMedia('(orientation: portrait)');
  isPortrait.value = mediaQuery.matches;
  mediaQuery.addEventListener('change', handleOrientationChange)

  await session.syncUserData();

  observer = new IntersectionObserver(async (entries) => {
    if (entries[0].isIntersecting && !messages.loadingBusy) {
      const result = await messages.loadNextMessages(loadCount);
      if (result < loadCount)
        finished.value = true;
    }
  }, { threshold: 0.5 })

  observer.observe(loading.value!);
});

onUnmounted(() => {
  if (mediaQuery) mediaQuery.removeEventListener('change', handleOrientationChange)
});

function handleOrientationChange(e: MediaQueryListEvent | MediaQueryList) {
  isPortrait.value = e.matches
}
</script>

<template>
  <TopBar/>

  <div v-if="isPortrait">
    <Box>
      <PostMessageBox/>

      <Box>
        <Message v-for="m in msg" :key="m.id" :data="m" />
      </Box>
      <span ref="loading" class="loading" v-if="!finished">加载中……</span>
    </Box>
  </div>
  <div v-else>
    <HorizontalSplit split="2fr 8fr" gap="1em">
      <Box style="">
        侧边栏，开发中~
      </Box>
      <Box>
        <PostMessageBox/>
        <div style="height: 1em;"/>
        <Box>
          <span>最新</span>
          <div style="height: 1em;"/>
          <Message v-for="m in msg" :key="m.id" :data="m" />
        </Box>
        <span ref="loading" class="loading" v-if="!finished">加载中……</span>
      </Box>
    </HorizontalSplit>
  </div>

  <Window title="注册" wid="register">
    <RegisterWindow/>
  </Window>
  <Window title="登录" wid="login">
    <LoginWindow/>
  </Window>
  <Window title="退出登录" wid="logout">
    <LogoutWindow/>
  </Window>
  <Window title="编辑消息" wid="editMessage" width="clamp(320px, 60vw, 960px)" height="60vh">
    <EditMessageWindow/>
  </Window>
  <Window title="删除消息" wid="deleteMessage">
    <DeleteMessageWindow/>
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