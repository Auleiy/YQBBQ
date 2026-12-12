import type {UserData} from "./types.ts";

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