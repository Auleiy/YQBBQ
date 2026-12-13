import * as bodies from "../common/bodies";
import * as result from "../common/resulting";
import {session} from "./session";

let userMap: Map<number, Promise<result.Result<bodies.GetUserResponse>>> = new Map();

function makeHeaders(): Headers {
    const headers: Headers = new Headers();
    if (session.loggedToken) {
        headers.append("Authorization", `Bearer ${session.loggedToken}`);
    }
    return headers;
}

async function GET<TResponse>(url: string): Promise<result.Result<TResponse>> {
    const res = await fetch(url, {
        headers: makeHeaders()
    });

    return processResponse(res);
}

async function POST<TRequest, TResponse>(url: string, request: TRequest): Promise<result.Result<TResponse>> {
    const res = await fetch(url, {
        method: "POST",
        headers: makeHeaders(),
        body: JSON.stringify(request)
    });

    return processResponse(res);
}

async function DELETE<TResponse>(url: string): Promise<result.Result<TResponse>> {
    const res = await fetch(url, {
        method: "DELETE",
        headers: makeHeaders()
    });

    return processResponse(res);
}

async function processResponse<TResponse>(res: Response): Promise<result.Result<TResponse>> {
    const success = res.status >= 200 && res.status < 300;
    if (success) {
        if (res.status === 204 || res.headers.get("Content-Length") === "0")
            return result.SuccessResult(undefined as TResponse);
        return result.SuccessResult(await res.json() as TResponse);
    }

    return result.FailResult(await res.json() as bodies.ErrorResponse);
}

export async function getMessage(begin: number, count: number): Promise<result.Result<bodies.GetMessageResponse>>
{
    return GET(`/api/v1/message?begin=${begin}&count=${count}`);
}

export async function postMessage(content: string, anonymous: boolean): Promise<result.Result<bodies.GetMessageResponse>>
{
    const body: bodies.PostMessageRequest = {
        content,
        anonymous
    };

    return POST("/api/v1/message", body);
}

export async function deleteMessage(id: number): Promise<result.Result<undefined>>
{
    return DELETE(`/api/v1/message?id=${id}`);
}


export async function getUserData(id: number): Promise<result.Result<bodies.GetUserResponse>> {
    const mapped = userMap.get(id);
    if (mapped)
        return mapped;

    const res: Promise<result.Result<bodies.GetUserResponse>> = GET(`/api/v1/user?id=${id}`);
    userMap.set(id, res);
    return res;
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

export async function logout(): Promise<result.Result<undefined>> {
    return GET("/api/v1/logout");
}

export async function register(userName: string, password: string): Promise<result.Result<undefined>> {
    const body: bodies.PostRegisterRequest = {
        userName,
        password
    };

    return POST("/api/v1/register", body);
}