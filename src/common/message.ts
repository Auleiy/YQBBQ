import * as conv from "./conv";

export interface MessageData
{
    id: number;
    sender: number;
    content: string;
    likes: number;
    anonymous: boolean;
    create_time: Date;
    last_edit_time: Date;
}

export function MessageData(raw: Record<string, unknown>): MessageData
{
    return {
        id: conv.getNumber(raw["id"]) ?? 0,
        sender: conv.getNumber(raw["sender"]) ?? 0,
        content: conv.getString(raw["content"]) ?? "Undefined",
        likes: conv.getNumber(raw["likes"]) ?? 0,
        anonymous: conv.getBoolean(raw["anonymous"]) ?? false,
        create_time: conv.getDate(raw["create_time"]) ?? new Date(0),
        last_edit_time: conv.getDate(raw["last_edit_time"]) ?? new Date(-1),
    };
}