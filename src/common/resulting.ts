import * as bodies from "./bodies";

export const messages: Record<string, string> = {
    login_success: "登录成功",
    register_success: "注册成功",
    logout_success: "退出登录成功",
    empty_username: "用户名为空",
    empty_password: "密码为空",
    empty_confirm_password: "确认密码为空",
    password_confirm_mismatch: "确认密码与密码不匹配",
    incorrect_username_or_password: "用户名或密码错误",
    user_name_already_exists: "用户名已存在",
    empty_content: "内容为空",
    post_success: "发送成功！"
}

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