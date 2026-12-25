import LoginWindow from "../components/windows/LoginWindow.vue";
import RegisterWindow from "../components/windows/RegisterWindow.vue";
import ConfirmWindow from "../components/windows/ConfirmWindow.vue";

import { type Component, reactive } from 'vue';

import { CssLength, CssLengthKeyword, CssLengthUnit } from "./CssLength.ts";
import * as api from "../api";
import * as resulting from "../../common/resulting";
import * as session from "../session";
import * as toasts from "../toasts"
import { MessageData } from "../../common/message";
import * as messages from "../messages";
import EditMessageWindow from "../components/windows/EditMessageWindow.vue";

export enum WindowStartupLocation {
    Center
}

export class WindowOptions {
    title: string;
    component: Component;
    properties: Record<string, any>;
    width: CssLength;
    height: CssLength;
    startupLocation: WindowStartupLocation = WindowStartupLocation.Center;

    constructor(title: string, component: Component, properties: Record<string, any> = {}, width: CssLength, height: CssLength) {
        this.title = title;
        this.component = component;
        this.properties = properties;
        this.width = width;
        this.height = height;
    }
}

export class WindowInstance {
    options: WindowOptions;
    id: number;
    x: CssLength;
    y: CssLength;
    width: CssLength;
    height: CssLength;
    order: number;
    transform: string;

    constructor(options: WindowOptions) {
        this.options = options;
        this.id = ++_topId;
        this.width = options.width;
        this.height = options.height;
        this.order = ++_topOrder;
        this.transform = "";

        switch (options.startupLocation) {
            case WindowStartupLocation.Center:
                this.x = CssLength.United(50, CssLengthUnit.Vw);
                this.y = CssLength.United(50, CssLengthUnit.Vh);
                this.transform = "translate(-50%, -50%)";
        }
    }
}

let _topId = 0;
let _topOrder = 0;

export const WindowSystem = {
    Windows: reactive<WindowInstance[]>([]),

    OpenWindow(window: WindowOptions): WindowInstance {
        const inst = new WindowInstance(window);
        this.Windows.push(inst);
        return inst;
    },

    CloseWindow(window: WindowInstance): void {
        const i = this.Windows.findIndex(w => w.id === window.id);
        if (i > -1) this.Windows.splice(i, 1);
    },

    FocusWindow(window: WindowInstance): void {
        window.order = ++_topOrder;
    }
}

function MakeConfirmWindowOptions(title: string, label: string, onConfirm: () => void | Promise<void>) {
    return new WindowOptions(title, ConfirmWindow, { label, onConfirm },
        CssLength.United(384, CssLengthUnit.Pt),
        CssLength.Keyword(CssLengthKeyword.FitContent));
}

async function Logout() {
    const result = await api.logout();
    if (result.success) {
        toasts.createToastPass(resulting.messages.logout_success, 3);
    } else {
        toasts.createToastError(resulting.messages[result.error!.error], 3);
    }

    await session.logout();
}

async function DeleteMessage(message: MessageData) {
    const result = await messages.deleteMessage(message.id);
    if (result.success) {
        toasts.createToastPass(resulting.messages.delete_success, 3);
    } else {
        toasts.createToastError(resulting.messages[result.error!.error], 3);
    }
}

export const WindowTemplates = {
    Login: new WindowOptions("登录", LoginWindow, {},
        CssLength.United(384, CssLengthUnit.Pt),
        CssLength.Keyword(CssLengthKeyword.FitContent)),

    Register: new WindowOptions("注册", RegisterWindow, {},
        CssLength.United(384, CssLengthUnit.Pt),
        CssLength.Keyword(CssLengthKeyword.FitContent)),

    Logout: MakeConfirmWindowOptions("退出登录",
        "真的要退出登录吗？",
        Logout),

    DeleteMessage(message: MessageData) {
        return MakeConfirmWindowOptions("删除消息",
            "真的要删除这条消息吗？",
            async () => await DeleteMessage(message))
    },

    EditMessage(message: MessageData) {
        return new WindowOptions("编辑消息", EditMessageWindow, { message },
            CssLength.United(512, CssLengthUnit.Pt),
            CssLength.Keyword(CssLengthKeyword.FitContent));
    },

    Confirm: MakeConfirmWindowOptions,
}