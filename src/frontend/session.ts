import {ref} from "vue";

import * as api from "./api";
import type {UserData} from "../common/user";

export let remainingCooldown = ref<number>(0);
export const loggedToken = ref<string | null>(localStorage.getItem("token"));
export const loggedUserData = ref<UserData | null>(null);

setInterval(() => {
    if (remainingCooldown.value !== 0.1) {
        remainingCooldown.value -= 1000
    }
}, 1000);

export async function login(token: string) {
    loggedToken.value = token;
    localStorage.setItem("token", token);
    await syncUserData();
}

export async function logout(): Promise<void> {
    loggedToken.value = null;
    localStorage.removeItem("token");
    await syncUserData();
}

export async function syncUserData() {
    if (!loggedToken.value) {
        loggedUserData.value = null;
        remainingCooldown.value = 0;
        return;
    }
    const me = await api.getWhoAmI();
    if (!me.success) {
        await logout();
        return;
    }
    loggedUserData.value = (await api.getUser(me.response!.userId)).response!.userData;
    remainingCooldown.value = (await api.getCooldownTime()).response!.cooldownTime;
}