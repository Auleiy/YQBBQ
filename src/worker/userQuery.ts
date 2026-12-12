import * as types from "../common/types";

export async function getUserById(env: Env, id: number): Promise<types.UserData | null>
{
    const user = await env.Main.prepare(`
            select u.id, u.name, u.level from users u
            where id = ?
                limit 1
        `)
        .bind(id)
        .first();

    if (user === null)
        return null;

    const titles = (await env.Main.prepare(`
            select t.title_id from user_titles t
            where user_id = ?
        `)
        .bind(id)
        .all())
        .results;

    if (!titles)
        return null;

    const arr = titles.map(t => t["title_id"] as number);

    return types.UserData(user, arr);
}

export async function getUserByName(env: Env, name: string): Promise<types.UserData | null>
{
    const id = await getUserIdByName(env, name);
    if (!id) return null;
    return await getUserById(env, id);
}

export async function getUserIdByName(env: Env, name: string): Promise<number | null>
{
    const id = await env.Main.prepare(`
            select u.id from users u
            where name = ?
            limit 1
        `)
        .bind(name)
        .first();

    if (!id) return null;
    return id.id as number;
}

export async function getUserPasswordHash(env: Env, id: number): Promise<string | null>
{
    const password = await env.Main.prepare(`
            select u.password from users u
            where id = ?
            limit 1
        `)
        .bind(id)
        .first();

    if (!password)
        return null;

    return password.password as string;
}

export async function addUser(env: Env, userName: string, password: string) : Promise<void>
{
    await env.Main.prepare(`
            insert into users (name, password) values (?, ?)
        `)
        .bind(userName, password)
        .run();
}

export async function hash(message: string) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-512', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex.toUpperCase();
}