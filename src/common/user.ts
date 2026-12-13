import * as conv from "./conv";

export interface UserData
{
    id: number;
    name: string;
    level: number;
    titles: number[];
}

export function UserData(raw: Record<string, unknown>, titles: number[]): UserData
{
    return {
        id: conv.getNumber(raw["id"]) ?? 0,
        name: conv.getString(raw["name"]) ?? "Undefined",
        level: conv.getNumber(raw["level"]) ?? 0,
        titles: titles,
    };
}

export const AnonymousUser: UserData = {
    id: -1,
    name: "匿名用户",
    level: -1,
    titles: [],
}

export interface UserTitle {
    id: number;
    name: string;
    color: string;
}

export const titleOwner = { id: 0, name: "站长", color: "#AFAFFF" };
export const titleAdmin = { id: 1, name: "管理员", color: "#FFAFFF" };

export const titles: UserTitle[] = [
    titleOwner,
    titleAdmin,
]

export function getTitle(id: number): UserTitle {
    return titles[id];
}

export function isAdmin(user: UserData | null): boolean {
    return user?.titles.includes(titleAdmin.id) ?? false;
}