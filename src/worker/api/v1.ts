import * as conv from "../../common/conv";
import * as bodies from "../../common/bodies";
import * as messageQuery from "../messageQuery";
import * as userQuery from "../userQuery";
import * as auth from "../auth";
import * as respond from "../respond";
import {editMessage, getMessageNoAnonymous} from "../messageQuery";

const cooldownTime: number = 30_000;

export default {
    async message(request: Request, env: Env): Promise<Response> {
        switch (request.method) {
            case "GET": {
                const params = new URL(request.url).searchParams;

                const begin = conv.getNumber(params.get("begin")) ?? 0;
                const count = conv.getNumber(params.get("count")) ?? 20;

                const userId = await auth.resolveAuthorizationToken(env, request.headers);

                let body: bodies.GetMessageResponse;
                if (userId)
                    body = {
                        messages: await messageQuery.getMessageNotLogged(env, begin, count)
                    };
                else
                    body = {
                        messages: await messageQuery.getMessageNotLogged(env, begin, count)
                    };

                return respond.successData(body);
            }

            case "POST": {
                const userId = await auth.resolveAuthorizationToken(env, request.headers);
                if (!userId) return respond.unauthorized();

                const isAdmin = await userQuery.isAdmin(env, userId);

                if (!isAdmin) {
                    const lastMessageTime = (await userQuery.getUserLastMessageTime(env, userId))!;
                    const elapsedSeconds = Date.now() - lastMessageTime.getTime();

                    if (elapsedSeconds < cooldownTime) {
                        return respond.coolDown(cooldownTime - elapsedSeconds)
                    }
                }

                const reqBody = await request.json<bodies.PostMessageRequest>();

                const messages = await messageQuery.postMessage(env, userId, reqBody.content, reqBody.anonymous);

                if (!isAdmin)
                    await userQuery.setUserLastMessageTime(env, userId);

                let resBody: bodies.PostMessageResponse = {
                    messages,
                    cooldownTime: isAdmin ? 0 : cooldownTime
                };

                return respond.successData(resBody);
            }

            case "DELETE": {
                const userId = await auth.resolveAuthorizationToken(env, request.headers);
                if (!userId) return respond.unauthorized();

                const params = new URL(request.url).searchParams;

                const id = conv.getNumber(params.get("id"));
                if (!id) return respond.urlParamNotProvided("id");

                const message = await messageQuery.getMessage(env, id);

                const isAdmin = await userQuery.isAdmin(env, userId);
                if (!isAdmin && message?.sender != userId)
                    return respond.unauthorized();

                await messageQuery.deleteMessage(env, id);

                return respond.success();
            }

            case "PATCH": {
                const userId = await auth.resolveAuthorizationToken(env, request.headers);
                if (!userId) return respond.unauthorized();

                const isAdmin = await userQuery.isAdmin(env, userId);
                const reqBody = await request.json<bodies.PatchMessageRequest>();
                const msg = await messageQuery.getMessageNoAnonymous(env, reqBody.id);
                if (!msg)
                    return respond.notFound("message");
                if (!isAdmin && msg.sender !== userId)
                    return respond.unauthorized();

                await messageQuery.editMessage(env, reqBody.id, reqBody.content);

                return respond.success();
            }

            default:
                return respond.methodNotAllowed("GET, POST, DELETE, PATCH");
        }
    },

    async user(request: Request, env: Env): Promise<Response> {
        switch (request.method) {
            case "GET":
                const params = new URL(request.url).searchParams;

                const id = conv.getNumber(params.get("id"));
                if (!id) return respond.urlParamNotProvided("id");

                const user = await userQuery.getUserById(env, id);
                if (!user) return respond.notFound("user");

                let body: bodies.GetUserResponse = {
                    userData: user
                };

                return respond.successData(body);

            default:
                return respond.methodNotAllowed("GET");
        }
    },

    async cooldownTime(request: Request, env: Env): Promise<Response> {
        switch (request.method) {
            case "GET":
                const userId = await auth.resolveAuthorizationToken(env, request.headers);
                if (!userId) return respond.unauthorized();

                const isAdmin = await userQuery.isAdmin(env, userId);

                let body: bodies.GetCooldownTimeResponse;
                if (isAdmin)
                    body = { cooldownTime: 0 };
                else {
                    const lastMessageTime = (await userQuery.getUserLastMessageTime(env, userId))!;
                    const elapsedSeconds = Date.now() - lastMessageTime.getTime();

                    body = { cooldownTime: cooldownTime - elapsedSeconds };
                }

                return respond.successData(body);

            default:
                return respond.methodNotAllowed("GET");
        }
    },

    async whoami(request: Request, env: Env): Promise<Response> {
        switch (request.method) {
            case "GET":
                const userId = await auth.resolveAuthorizationToken(env, request.headers);
                if (!userId) return respond.unauthorized();

                let body: bodies.GetWhoAmIResponse = {
                    userId
                };

                return respond.successData(body);

            default:
                return respond.methodNotAllowed("GET");
        }
    },

    async login(request: Request, env: Env): Promise<Response> {
        switch (request.method) {
            case "POST":
                const body = await request.json<bodies.PostLoginRequest>();

                const user = await userQuery.getUserByName(env, body.userName);
                if (!user) return respond.incorrectUserNameOrPassword();

                const pw = await userQuery.getUserPasswordHash(env, user.id);
                if (!pw) return respond.incorrectUserNameOrPassword();

                const pwInput = await userQuery.hash(body.password);
                if (pwInput !== pw) return respond.incorrectUserNameOrPassword();

                const token = await auth.createToken(env, user.id);

                const responseData: bodies.PostLoginResponse = {
                    token
                };

                return respond.successData(responseData);

            default:
                return respond.methodNotAllowed("POST");
        }
    },

    async register(request: Request, env: Env): Promise<Response> {
        switch (request.method) {
            case "POST":
                const body = await request.json<bodies.PostRegisterRequest>();

                if (await userQuery.getUserIdByName(env, body.userName)) return respond.userNameAlreadyExists();

                const pw = await userQuery.hash(body.password);

                await userQuery.addUser(env, body.userName, pw);

                return respond.success();

            default:
                return respond.methodNotAllowed("POST");
        }
    },

    async logout(request: Request, env: Env): Promise<Response> {
        switch (request.method) {
            case "GET":
                const userId = await auth.resolveAuthorizationToken(env, request.headers);
                if (!userId) return respond.unauthorized();

                return respond.success();

            default:
                return respond.methodNotAllowed("POST");
        }
    },
}
