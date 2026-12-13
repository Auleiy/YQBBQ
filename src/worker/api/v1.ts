import * as conv from "../../common/conv";
import * as bodies from "../../common/bodies";
import * as messageQuery from "../messageQuery";
import * as userQuery from "../userQuery";
import * as auth from "../auth";
import * as respond from "../respond";

export default {
    async message(request: Request, env: Env): Promise<Response> {
        switch (request.method) {
            case "GET":
                const params = new URL(request.url).searchParams;

                const begin = conv.getNumber(params.get("begin")) ?? 0;
                const count = conv.getNumber(params.get("count")) ?? 20;

                const token = auth.extractAuthorizationToken(request.headers);

                let body: bodies.GetMessageResponse;
                if (token)
                    body = {
                        messages: await messageQuery.getMessageNotLogged(env, begin, count)
                    };
                else
                    body = {
                        messages: await messageQuery.getMessageNotLogged(env, begin, count)
                    };

                return respond.successData(body);

            default:
                return respond.methodNotAllowed("GET");
        }
    },

    async user(request: Request, env: Env): Promise<Response> {
        switch (request.method) {
            case "GET":
                const params = new URL(request.url).searchParams;

                const id = conv.getNumber(params.get("id"));
                if (!id) return respond.urlParamNotProvided("id");

                const user = await userQuery.getUserById(env, id);
                if (!user) return respond.userNotFound();

                let body: bodies.GetUserResponse = {
                    userData: user
                };

                return respond.successData(body);

            default:
                return respond.methodNotAllowed("GET");
        }
    },

    async whoami(request: Request, env: Env): Promise<Response> {
        switch (request.method) {
            case "GET":
                const token = auth.extractAuthorizationToken(request.headers);
                if (!token) return respond.unauthorized();

                const userId = await auth.resolveToken(env, token);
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
                const token = auth.extractAuthorizationToken(request.headers);
                if (!token) return respond.unauthorized();

                const user = await auth.resolveToken(env, token);
                if (!user) return respond.unauthorized();

                await auth.revokeToken(env, token);

                return respond.success();

            default:
                return respond.methodNotAllowed("POST");
        }
    },
}
