import type {MessageData} from "./message.ts";
import * as user from "./user";

export interface Request {}

export interface Response {}

export interface SuccessResponse extends Response {}

export interface ErrorResponse extends Response {
    error: string;
}

export interface MethodNotAllowedResponse extends ErrorResponse {
    allows: string;
}

export interface UrlParamNotProvidedResponse extends ErrorResponse {
    paramName: string;
}

export interface PostCooldownResponse extends ErrorResponse {
    cooldownTime: number;
}

export interface GetMessageResponse extends SuccessResponse {
    messages: MessageData[];
}

export interface PostMessageRequest extends Request {
    content: string;
    anonymous: boolean;
}

export interface PostMessageResponse extends SuccessResponse {
    messages: MessageData[];
    cooldownTime: number;
}

export interface PatchMessageRequest extends Request {
    id: number;
    content: string;
}

export interface GetUserResponse extends SuccessResponse {
    userData: user.UserData;
}

export interface GetCooldownTimeResponse extends SuccessResponse {
    cooldownTime: number;
}

export interface GetWhoAmIResponse extends SuccessResponse {
    userId: number;
}

export interface PostLoginRequest extends Request {
    userName: string;
    password: string;
}

export interface PostLoginResponse extends SuccessResponse {
    token: string;
}

export interface PostRegisterRequest extends Request{
    userName: string;
    password: string;
}