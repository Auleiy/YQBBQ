import type {MessageData, UserData} from "./types.ts";

export interface ErrorResponse {
    error: string;
}

export interface MethodNotAllowedResponse extends ErrorResponse {
    allows: string;
}

export interface UrlParamNotProvidedResponse extends ErrorResponse {
    paramName: string;
}

export interface MessagesResponse {
    messages: MessageData[];
}

export interface UserResponse {
    userData: UserData;
}

export interface WhoAmIResponse {
    userId: number;
}

export interface LoginRequest {
    userName: string;
    password: string;
}

export interface LoginResponse {
    token: string;
}

export interface RegisterRequest {
    userName: string;
    password: string;
}

export interface LogoutRequest {
    token: string;
}
