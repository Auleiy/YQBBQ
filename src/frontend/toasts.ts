import {reactive} from "vue";

const iconInfo = "nf-cod-info";
const iconWarning = "nf-cod-warning";
const iconPass = "nf-cod-pass";
const iconError = "nf-cod-error";

export interface ToastData {
    id: string;
    icon: string;
    message: string;
    duration: number;
}

export const toasts = reactive(new Map<string, ToastData>());

export function createToast(icon: string, message: string, duration: number): ToastData {
    const id = crypto.randomUUID();
    const data: ToastData = {
        id,
        icon,
        message,
        duration
    };
    toasts.set(id, data);
    return data;
}

export function createToastInfo(message: string, duration: number): ToastData {
    return createToast(iconInfo, message, duration);
}

export function createToastWarning(message: string, duration: number): ToastData {
    return createToast(iconWarning, message, duration);
}

export function createToastPass(message: string, duration: number): ToastData {
    return createToast(iconPass, message, duration);
}

export function createToastError(message: string, duration: number): ToastData {
    return createToast(iconError, message, duration);
}

export function deleteToast(data: ToastData) {
    toasts.delete(data.id);
}