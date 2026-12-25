// @deprecated 改用 `WindowSystem`

import {computed, inject, onMounted, provide, reactive, watch} from "vue";
import type {InjectionKey, Ref} from "vue";

const visibleMap = reactive(new Map<string, boolean>());
const argMap = new Map<string, any>();

export function isWindowVisible(id: string): boolean {
    return visibleMap.get(id) ?? false;
}
export function openWindow(id: string) {
    visibleMap.set(id, true);
}
export function closeWindow(id: string) {
    visibleMap.set(id, false);
}
const windowIdKey: InjectionKey<string> = Symbol("window-id");
const windowVisibleKey: InjectionKey<Readonly<Ref<boolean>>> = Symbol("window-visible");

export function provideWindowContext(id: string) {
    provide(windowIdKey, id);
    provide(windowVisibleKey, computed(() => isWindowVisible(id)));
}

export function onWindowShow(callback: () => void) {
    const id = inject(windowIdKey, null);
    const visible = inject(windowVisibleKey, null);
    if (id === null || visible === null) {
        throw new Error("onWindowShow() 只能在Window插槽内的组件中调用");
    }

    watch(visible, (shown) => {
        if (shown) callback();
    }, {flush: "post"});

    onMounted(() => {
        if (visible.value) callback();
    });
}

export function pushArg(name: string, value: any) {
    argMap.set(name, value);
}
export function popArg(): Map<string, any> {
    const result = new Map<string, any>(argMap);
    argMap.clear();
    return result;
}