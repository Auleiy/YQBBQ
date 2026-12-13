export function getNumber(v: unknown): number | null {
    if (typeof v === "number" && Number.isFinite(v)) return v;
    if (typeof v === "string" && v.trim() !== "") {
        const number = Number(v);
        if (Number.isFinite(number))
            return number;
    }
    return null;
}

export function getDate(v: unknown): Date | null {
    if (v instanceof Date && !Number.isNaN(v.getTime())) return v;
    if (typeof v === "number") return new Date(v);
    if (typeof v === "string") {
        if (/^\d+$/.test(v)) return new Date(Number(v));
        const t = Date.parse(v);
        if (!Number.isNaN(t)) return new Date(t);
    }
    return null;
}

export function getString(v: unknown): string | null {
    if (typeof v === "string") return v;
    return null;
}

export function getBoolean(v: unknown): boolean | null {
    if (typeof v === "boolean") return v;
    return null;
}

export function toDate(v: unknown): Date {
    if (v instanceof Date) return v;
    if (typeof v === "number") return new Date(v);
    if (typeof v === "string") {
        const d = new Date(v);
        if (!Number.isNaN(d.getTime())) return d;
    }
    return new Date(0);
}

export function dateToString(v: unknown): string {
    let date = toDate(v);
    let now = new Date();

    let diff = (now.getTime() - date.getTime()) / 1000;

    if (diff < 60) return '刚刚';
    if (diff < 3600) return `${Math.floor(diff / 60)}分钟前`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}小时前`;
    if (diff < 604800) return `${Math.floor(diff / 86400)}天前`;
    return date.toLocaleDateString();
}