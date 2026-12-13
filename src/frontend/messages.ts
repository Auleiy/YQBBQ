import {ref} from "vue";

import * as types from "../common/types"
import * as api from "./api.ts";

export const messages = ref<types.MessageData[]>([]);
const loadedMessageIds = new Set<number>();
export let busy: boolean = false;

export async function loadMessages(begin: number, count: number): Promise<number> {
    busy = true;
    const newMessages = (await api.getMessage(begin, count)).response?.messages;

    if (!newMessages || newMessages.length === 0) {
        busy = false;
        return 0;
    }

    const result = pushMessages(newMessages);
    busy = false;
    return result;
}

let loaded: number = 0;
export async function loadNextMessages(count: number): Promise<number> {
    const result = await loadMessages(loaded, count);
    loaded += count;
    return result;
}

export async function postMessage(content: string, anonymous: boolean): Promise<number> {
    const newMessages = (await api.postMessage(content, anonymous)).response?.messages;
    if (!newMessages || newMessages.length === 0) return 0;

    return insertMessagesStart(newMessages);
}

export async function deleteMessage(id: number): Promise<void> {
    await api.deleteMessage(id);
    deleteMessageValue(id);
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