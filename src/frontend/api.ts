import * as bodies from "../common/bodies";
import * as result from "../common/resulting";
import {session} from "./session";

let userMap: Map<number, Promise<result.Result<bodies.UserResponse>>> = new Map();

async function get<TResponse>(url: string): Promise<result.Result<TResponse>> {
    const headers: Headers = new Headers();
    if (session.loggedToken) {
        headers.append("Authorization", `Bearer ${session.loggedToken}`);
    }

    const res = await fetch(url, {
        headers
    });

    return processResponse(res);
}

async function post<TRequest, TResponse>(url: string, request: TRequest): Promise<result.Result<TResponse>> {
    const headers: Headers = new Headers();
    if (session.loggedToken) {
        headers.append("Authorization", `Bearer ${session.loggedToken}`);
    }

    const res = await fetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify(request)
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

export async function getMessages(): Promise<result.Result<bodies.MessagesResponse>>
{
    return get("/api/v1/messages");
}

export async function getUserData(id: number): Promise<result.Result<bodies.UserResponse>> {
    const mapped = userMap.get(id);
    if (mapped)
        return mapped;

    const res = get<bodies.UserResponse>(`/api/v1/user?id=${id}`);
    userMap.set(id, res);
    return res;
}

export async function getWhoAmI(): Promise<result.Result<bodies.WhoAmIResponse>> {
    return get<bodies.WhoAmIResponse>("/api/v1/whoami");
}

export async function login(userName: string, password: string): Promise<result.Result<bodies.LoginResponse>> {
    const body: bodies.LoginRequest = {
        userName,
        password
    };

    return post<bodies.LoginRequest, bodies.LoginResponse>("/api/v1/login", body);
}

export async function logout(): Promise<result.Result<undefined>> {
    return get("/api/v1/logout");
}

export async function register(userName: string, password: string): Promise<result.Result<undefined>> {
    const body: bodies.RegisterRequest = {
        userName,
        password
    };

    return post<bodies.RegisterRequest, undefined>("/api/v1/register", body);
}