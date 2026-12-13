import * as bodies from "../common/bodies";
import * as result from "../common/resulting";
import * as session from "./session";

function makeHeaders(): Headers {
    const headers: Headers = new Headers();
    if (session.loggedToken.value) {
        headers.append("Authorization", `Bearer ${session.loggedToken.value}`);
    }
    return headers;
}

async function GET<TSuccessResponse extends bodies.SuccessResponse>(url: string): Promise<result.Result<TSuccessResponse>> {
    const res = await fetch(url, {
        headers: makeHeaders()
    });

    return processResponse(res);
}

async function POST<TRequest, TSuccessResponse extends bodies.SuccessResponse>(url: string, request: TRequest): Promise<result.Result<TSuccessResponse>> {
    const res = await fetch(url, {
        method: "POST",
        headers: makeHeaders(),
        body: JSON.stringify(request)
    });

    return processResponse(res);
}

async function DELETE<TSuccessResponse extends bodies.SuccessResponse>(url: string): Promise<result.Result<TSuccessResponse>> {
    const res = await fetch(url, {
        method: "DELETE",
        headers: makeHeaders()
    });

    return processResponse(res);
}

async function PATCH<TRequest, TSuccessResponse extends bodies.SuccessResponse>(url: string, request: TRequest): Promise<result.Result<TSuccessResponse>> {
    const res = await fetch(url, {
        method: "PATCH",
        headers: makeHeaders(),
        body: JSON.stringify(request)
    });

    return processResponse(res);
}

async function processResponse<TSuccessResponse extends bodies.SuccessResponse>(res: Response): Promise<result.Result<TSuccessResponse>> {
    const success = res.status >= 200 && res.status < 300;
    if (success) {
        if (res.status === 204 || res.headers.get("Content-Length") === "0")
            return result.SuccessResult(undefined as unknown as TSuccessResponse);
        return result.SuccessResult(await res.json() as TSuccessResponse);
    }

    return result.FailResult(await res.json() as bodies.ErrorResponse);
}

export async function getMessage(begin: number, count: number): Promise<result.Result<bodies.GetMessageResponse>> {
    return GET(`/api/v1/message?begin=${begin}&count=${count}`);
}

export async function postMessage(content: string, anonymous: boolean): Promise<result.Result<bodies.PostMessageResponse>> {
    const body: bodies.PostMessageRequest = {
        content,
        anonymous
    };

    return POST("/api/v1/message", body);
}

export async function deleteMessage(id: number): Promise<result.Result<any>> {
    return DELETE(`/api/v1/message?id=${id}`);
}

export async function editMessage(id: number, content: string): Promise<result.Result<any>> {
    const body: bodies.PatchMessageRequest = {
        id,
        content
    };
    return PATCH(`/api/v1/message`, body);
}

export async function getUser(id: number): Promise<result.Result<bodies.GetUserResponse>> {
    return GET(`/api/v1/user?id=${id}`);
}

export async function getCooldownTime(): Promise<result.Result<bodies.GetCooldownTimeResponse>> {
    return GET(`/api/v1/cooldownTime`);
}

export async function getWhoAmI(): Promise<result.Result<bodies.GetWhoAmIResponse>> {
    return GET("/api/v1/whoami");
}

export async function login(userName: string, password: string): Promise<result.Result<bodies.PostLoginResponse>> {
    const body: bodies.PostLoginRequest = {
        userName,
        password
    };

    return POST("/api/v1/login", body);
}

export async function logout(): Promise<result.Result<any>> {
    return GET("/api/v1/logout");
}

export async function register(userName: string, password: string): Promise<result.Result<any>> {
    const body: bodies.PostRegisterRequest = {
        userName,
        password
    };

    return POST("/api/v1/register", body);
}