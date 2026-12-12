import * as types from "../common/types";

const MaxCount: number = 40;

export async function getMessageNotLogged(env: Env, begin: number, count: number): Promise<types.MessageData[]>
{
    const { results } = await env.Main.prepare(`
            select m.id,
                iif(m.anonymous = 1, null, m.sender) as sender,
                m.content,
                m.likes,
                m.anonymous,
                m.create_time
            from messages m
            order by m.create_time desc
                limit ? offset ?
        `)
        .bind(Math.min(count, MaxCount), begin)
        .all();
    return results.map(data => types.MessageData(data));
}