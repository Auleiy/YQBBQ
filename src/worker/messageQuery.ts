import * as types from "../common/message";

const MaxCount: number = 40;

function convertMessageData(raw: Record<string, unknown>): types.MessageData {
    return types.MessageData(raw);
}

function mapMessageData(raw: Record<string, unknown>[]): types.MessageData[] {
    return raw.map(data => convertMessageData(data));
}

export async function getMessageNotLogged(env: Env, begin: number, count: number): Promise<types.MessageData[]> {
    const { results } = await env.Main.prepare(`
            select m.id,
                iif(m.anonymous = 1, -1, m.sender) as sender,
                m.content,
                m.likes,
                m.anonymous,
                m.create_time,
                m.last_edit_time
            from messages m
            order by m.create_time desc
                limit ? offset ?
        `)
        .bind(Math.min(count, MaxCount), begin)
        .all();

    return mapMessageData(results);
}

export async function getMessage(env: Env, id: number): Promise<types.MessageData | null> {
    const result = await env.Main.prepare(`
        select m.id,
               iif(m.anonymous = 1, -1, m.sender) as sender,
               m.content,
               m.likes,
               m.anonymous,
               m.create_time,
               m.last_edit_time
        from messages m where m.id = ?
    `)
        .bind(id)
        .first();

    if (result)
        return convertMessageData(result);
    return null;
}

export async function getMessageNoAnonymous(env: Env, id: number): Promise<types.MessageData | null> {
    const result = await env.Main.prepare(`
        select m.id,
               m.sender,
               m.content,
               m.likes,
               m.anonymous,
               m.create_time,
               m.last_edit_time
        from messages m where m.id = ?
    `)
        .bind(id)
        .first();

    if (result)
        return convertMessageData(result);
    return null;
}

export async function postMessage(env: Env, sender: number, content: string, anonymous: boolean): Promise<types.MessageData[]> {
    const { results } = await env.Main.prepare(`
        insert into messages
            (sender, content, anonymous) values (?, ?, ?)
        returning id,
            iif(anonymous = 1, null, sender) as sender,
            content,
            likes,
            anonymous,
            create_time,
            last_edit_time
    `)
        .bind(sender, content, anonymous ? 1 : 0)
        .all();

    return mapMessageData(results);
}

export async function deleteMessage(env: Env, id: number): Promise<void> {
    await env.Main.prepare(`
        delete from messages where id = ?
    `)
        .bind(id)
        .run();
}

export async function editMessage(env: Env, id: number, content: string): Promise<void> {
    await env.Main.prepare(`
        update messages set content = ?, last_edit_time = ? where id = ?
    `)
        .bind(content, Date.now(), id)
        .run();
}