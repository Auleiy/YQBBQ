import * as bodies from "../common/bodies"
import type {PostCooldownResponse} from "../common/bodies";

const headersJson = {
    "Content-Type": "application/json"
}

export function methodNotAllowed(allows: string): Response {
    return Response.json({
        error: "method_not_allowed",
        allows
    } as bodies.MethodNotAllowedResponse, {
        status: 405,
        headers: {
            ...headersJson,
            Allows: allows
        },
    })
}

export function urlParamNotProvided(paramName: string): Response {
    return Response.json({
        error: "url_param_not_provided",
        paramName
    } as bodies.UrlParamNotProvidedResponse, {
        status: 401,
        headers: headersJson
    })
}

export function userNotFound(): Response {
    return Response.json({
        error: "user_not_found"
    } as bodies.ErrorResponse, {
        status: 404,
        headers: headersJson
    })
}

export function coolDown(time: number): Response {
    return Response.json({
        error: "cooling_down",
        cooldownTime: time
    } as bodies.PostCooldownResponse, {
        status: 429,
        headers: headersJson
    })
}

export function incorrectUserNameOrPassword(): Response {
    return Response.json({
        error: "incorrect_username_or_password"
    }, {
        status: 401,
        headers: headersJson
    })
}

export function unauthorized(): Response {
    return Response.json({
        error: "unauthorized"
    }, {
        status: 401,
        headers: headersJson
    })
}

export function userNameAlreadyExists(): Response {
    return Response.json({
        error: "user_name_already_exists"
    }, {
        status: 409,
        headers: headersJson
    })
}

export function successData(data: any): Response {
    return Response.json(data, {
        status: 200,
        headers: headersJson
    })
}

export function success(): Response {
    return new Response(null, {
        status: 204,
        headers: {}
    })
}