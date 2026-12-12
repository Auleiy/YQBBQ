import * as utils from "./conv";

export interface MessageData
{
    id: number;
    sender: number;
    content: string;
    likes: number;
    anonymous: boolean;
    create_time: Date;
}

export interface UserData
{
    id: number;
    name: string;
    level: number;
    titles: number[];
}

export const AnonymousUser: UserData = {
    id: -1,
    name: "匿名用户",
    level: -1,
    titles: [],
}

export function MessageData(raw: Record<string, unknown>): MessageData
{
    return {
        id: utils.getNumber(raw["id"]) ?? 0,
        sender: utils.getNumber(raw["sender"]) ?? 0,
        content: utils.getString(raw["content"]) ?? "Undefined",
        likes: utils.getNumber(raw["likes"]) ?? 0,
        anonymous: utils.getBoolean(raw["anonymous"]) ?? false,
        create_time: utils.getDate(raw["create_time"]) ?? new Date(0),
    };
}

export function UserData(raw: Record<string, unknown>, titles: number[]): UserData
{
    return {
        id: utils.getNumber(raw["id"]) ?? 0,
        name: utils.getString(raw["name"]) ?? "Undefined",
        level: utils.getNumber(raw["level"]) ?? 0,
        titles: titles,
    };
}