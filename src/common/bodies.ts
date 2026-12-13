import type {MessageData, UserData} from "./types";

export interface ErrorResponse {
    error: string;
}

export interface MethodNotAllowedResponse extends ErrorResponse {
    allows: string;
}

export interface UrlParamNotProvidedResponse extends ErrorResponse {
    paramName: string;
}

export interface GetMessageResponse {
    messages: MessageData[];
}

export interface PostMessageRequest {
    content: string;
    anonymous: boolean;
}

export interface GetUserResponse {
    userData: UserData;
}

export interface GetWhoAmIResponse {
    userId: number;
}

export interface PostLoginRequest {
    userName: string;
    password: string;
}

export interface PostLoginResponse {
    token: string;
}

export interface PostRegisterRequest {
    userName: string;
    password: string;
}