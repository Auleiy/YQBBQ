import {reactive} from "vue";

import type {UserData} from "../common/types";
import {getUserData, getWhoAmI} from "./api";

export const session = reactive({
    loggedToken: localStorage.getItem("token") as string | null,
    loggedUserData: null as UserData | null
})

export async function login(token: string) {
    session.loggedToken = token;
    localStorage.setItem("token", token);
    await syncUserData();
}

export async function logout(): Promise<void> {
    session.loggedToken = null;
    localStorage.removeItem("token");
    await syncUserData();
}

export async function syncUserData() {
    if (!session.loggedToken) {
        session.loggedUserData = null;
        return;
    }
    const me = await getWhoAmI();
    if (!me.success) {
        await logout();
        return;
    }
    session.loggedUserData = (await getUserData(me.response!.userId)).response!.userData;
}