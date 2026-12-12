import {reactive} from "vue";

const visibleMap = reactive(new Map<string, boolean>());

export function isWindowVisible(id: string): boolean {
    return visibleMap.get(id) ?? false;
}
export function openWindow(id: string) {
    visibleMap.set(id, true);
}
export function closeWindow(id: string) {
    visibleMap.set(id, false);
}