import * as jwt from "jose"

export async function createToken(env: Env, id: number): Promise<string> {
    const secret = new TextEncoder().encode(env.JWT_SECRET);
    const jti = crypto.randomUUID();

    return await new jwt.SignJWT({uid: id})
        .setProtectedHeader({alg: "HS256"})
        .setJti(jti)
        .setExpirationTime("7d")
        .sign(secret);
}

export async function revokeToken(env: Env, token: string): Promise<void> {
    const payload = await verifyTokenStrict(env, token);
    if (!payload) return;

    const jti = payload.jti!;

    if (await env.RevokedTokens.get(jti))
        return;

    const exp = payload.exp!;
    const ttl = exp - Math.floor(Date.now() / 1000);
    await env.RevokedTokens.put(jti, Date.now().toString(), { expirationTtl: ttl });
}

export async function verifyToken(env: Env, token: string): Promise<jwt.JWTPayload | null> {
    const secret = new TextEncoder().encode(env.JWT_SECRET);
    let payload: jwt.JWTPayload;
    try {
        ({payload} = await jwt.jwtVerify(token, secret, {algorithms: ["HS256"]}));
    } catch {
        return null;
    }
    const v = await env.RevokedTokens.get(payload.jti!);
    if (v) {
        const revokeTime = parseInt(v);
        if (Date.now() - revokeTime > 10000) return null; // 超过并行窗口期
    }

    return payload;
}

export async function verifyTokenStrict(env: Env, token: string): Promise<jwt.JWTPayload | null> {
    const secret = new TextEncoder().encode(env.JWT_SECRET);
    const { payload } = await jwt.jwtVerify(token, secret, { algorithms: ["HS256"] });

    const v = await env.RevokedTokens.get(payload.jti!);
    if (v) return null; // 不予宽限

    return payload;
}

export async function resolveToken(env: Env, token: string): Promise<number | null> {
    const payload = await verifyToken(env, token);
    if (!payload) return null;

    return payload.uid as number;
}

export async function resolveTokenStrict(env: Env, token: string): Promise<number | null> {
    const payload = await verifyTokenStrict(env, token);
    if (!payload) return null;

    return payload.uid as number;
}

export async function refreshToken(env: Env, token: string): Promise<string | null> {
    const id = await resolveTokenStrict(env, token);
    if (!id) return null;

    const newToken = await createToken(env, id);
    await revokeToken(env, token);
    return newToken;
}

export function extractAuthorizationToken(headers: Headers): string | null {
    const auth = headers.get("Authorization");
    if (!auth) return null;

    const [scheme, token] = auth.split(" ");
    if (scheme?.toLowerCase() !== "bearer" || !token) return null;

    return token;
}

export async function resolveAuthorizationToken(env: Env, headers: Headers): Promise<number | null> {
    const token = extractAuthorizationToken(headers);
    if (!token) return null;

    const userId = await resolveToken(env, token);
    if (!userId) return null;

    return userId;
}