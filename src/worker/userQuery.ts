import * as user from "../common/user";

export async function getUserById(env: Env, id: number): Promise<user.UserData | null>
{
    const u = await env.Main.prepare(`
        select u.id, u.name, u.level from users u where id = ? limit 1
    `)
        .bind(id)
        .first();

    if (u === null)
        return null;

    const titles = (await env.Main.prepare(`
        select t.title_id from user_titles t where user_id = ?
    `)
        .bind(id)
        .all())
        .results;

    if (!titles)
        return null;

    const arr = titles.map(t => t["title_id"] as number);

    return user.UserData(u, arr);
}

export async function getUserByName(env: Env, name: string): Promise<user.UserData | null>
{
    const id = await getUserIdByName(env, name);
    if (!id) return null;
    return await getUserById(env, id);
}

export async function getUserIdByName(env: Env, name: string): Promise<number | null>
{
    const id = await env.Main.prepare(`
        select u.id from users u where name = ? limit 1
    `)
        .bind(name)
        .first();

    if (!id) return null;
    return id.id as number;
}

export async function getUserTitles(env: Env, id: number): Promise<number[] | null>
{
    const { results } = await env.Main.prepare(`
        select t.title_id from user_titles t where user_id = ?
    `)
        .bind(id)
        .all();

    return results.map(t => t.title_id as number);
}

export async function isAdmin(env: Env, id: number): Promise<boolean> {
    return (await getUserTitles(env, id))?.includes(1) ?? false; // 1: 管理员
}

export async function getUserPasswordHash(env: Env, id: number): Promise<string | null>
{
    const password = await env.Main.prepare(`
        select u.password from users u where id = ? limit 1
    `)
        .bind(id)
        .first();

    if (!password)
        return null;

    return password.password as string;
}

export async function getUserLastMessageTime(env: Env, id: number): Promise<Date | null>
{
    const lastMessageTime = await env.Main.prepare(`
        select u.lastMessageTime from users u where id = ? limit 1
    `)
        .bind(id)
        .first();

    if (!lastMessageTime)
        return null;

    return new Date(lastMessageTime.lastMessageTime as number);
}

export async function setUserLastMessageTime(env: Env, id: number): Promise<void>
{
    await env.Main.prepare(`
        update users set lastMessageTime = ? where id = ?
    `)
        .bind(Date.now(), id)
        .run();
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