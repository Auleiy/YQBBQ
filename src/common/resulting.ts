import * as bodies from "./bodies";

const localeValues = {
    login_success: "登录成功！",
    register_success: "注册成功！",
    logout_success: "退出登录成功！",
    empty_username: "用户名不能为空哦",
    empty_password: "密码不能为空哦",
    empty_confirm_password: "确认密码不能为空哦",
    password_confirm_mismatch: "确认密码要和密码一样！",
    incorrect_username_or_password: "用户名或密码错误……",
    user_name_already_exists: "用户名已存在！",
    empty_content: "内容不能为空哦",
    post_success: "发送成功！",
    edit_success: "修改成功！",
    edit_failed_no_reason: "修改失败……不知道为什么",
    content_not_changed: "你还没修改消息诶……点右上角的叉子可以直接关闭的",
    delete_success: "删除成功！"
} as const;

export const messages: MessageTable = localeValues;

export type MessageKey = keyof typeof localeValues
export type MessageTable = typeof localeValues & Record<string, string>

export interface Result<TResponse extends bodies.SuccessResponse> {
    success: boolean,
    response: TResponse | null,
    error: bodies.ErrorResponse | null
}

export function SuccessResult<T extends bodies.SuccessResponse>(response: T): Result<T> {
    return {
        success: true,
        response,
        error: null
    }
}

export function FailResult(error: bodies.ErrorResponse): Result<any> {
    return {
        success: false,
        response: null,
        error
    };
}