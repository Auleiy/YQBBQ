import {ref} from "vue";

import * as types from "../common/message"
import * as api from "./api";
import * as session from "./session";
import type {PostCooldownResponse} from "../common/bodies";
import type {Result} from "../common/resulting.ts";

export const messages = ref<types.MessageData[]>([]);
const loadedMessageIds = new Set<number>();
export let loadingBusy: boolean = false;

export async function loadMessages(begin: number, count: number): Promise<number> {
    loadingBusy = true;
    const newMessages = (await api.getMessage(begin, count)).response?.messages;

    if (!newMessages || newMessages.length === 0) {
        loadingBusy = false;
        return 0;
    }

    const result = pushMessages(newMessages);
    loadingBusy = false;
    return result;
}

let loaded: number = 0;
export async function loadNextMessages(count: number): Promise<number> {
    const result = await loadMessages(loaded, count);
    loaded += count;
    return result;
}

export async function postMessage(content: string, anonymous: boolean): Promise<number> {
    session.remainingCooldown.value = 0.1;

    const res = await api.postMessage(content, anonymous);

    if (res.success) {
        const newMessages = res.response!.messages;
        if (newMessages.length === 0) return 0;

        session.remainingCooldown.value = res.response!.cooldownTime;
        return insertMessagesStart(newMessages);
    } else {
        session.remainingCooldown.value = (res.error as PostCooldownResponse).cooldownTime;
        return 0;
    }
}

export async function editMessage(id: number, content: string): Promise<boolean> {
    const res = await api.editMessage(id, content);
    if (res.success) {
        const m = messages.value.findIndex(m => m.id === id);
        messages.value[m].content = content;
        messages.value[m].last_edit_time = new Date(Date.now());
    }
    return res.success;
}

export async function deleteMessage(id: number): Promise<Result<any>> {
    const result = await api.deleteMessage(id);
    deleteMessageValue(id);
    return result;
}

function pushMessages(newMessages: types.MessageData[]): number {
    const uniqueMessages = newMessages.filter(m => !loadedMessageIds.has(m.id));

    messages.value!.push(...uniqueMessages);
    uniqueMessages.forEach(m => loadedMessageIds.add(m.id));

    return uniqueMessages.length;
}

function insertMessagesStart(newMessages: types.MessageData[]): number {
    const uniqueMessages = newMessages.filter(m => !loadedMessageIds.has(m.id));
    if (uniqueMessages.length === 0) return 0;

    messages.value = [...uniqueMessages, ...messages.value!];
    uniqueMessages.forEach(m => loadedMessageIds.add(m.id));

    return uniqueMessages.length;
}

function deleteMessageValue(id: number): void {
    messages.value = messages.value.filter(m => m.id !== id);
    loadedMessageIds.delete(id);
}