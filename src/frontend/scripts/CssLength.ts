export enum CssLengthUnit {
    Px = "px",
    Percent = "%",
    Em = "em",
    Rem = "rem",
    Ex = "ex",
    Ch = "ch",
    Vw = "vw",
    Vh = "vh",
    Vmin = "vmin",
    Vmax = "vmax",
    Cm = "cm",
    Mm = "mm",
    In = "in",
    Pt = "pt",
    Pc = "pc",
}

export enum CssLengthKeyword {
    Auto = "auto",
    FitContent = "fit-content",
    MinContent = "min-content",
    MaxContent = "max-content"
}

export class CssLength {
    static United(value: number, unit: CssLengthUnit): CssLength {
        return new UnitedCssLength(value, unit);
    }

    static Keyword(keyword: CssLengthKeyword): CssLength {
        return new KeywordCssLength(keyword);
    }
}

class UnitedCssLength extends CssLength {
    readonly value: number | null;
    readonly unit: CssLengthUnit;

    constructor(value: number | null, unit: CssLengthUnit) {
        super();
        this.value = value;
        this.unit = unit;
    }

    toString(): string {
        return `${this.value}${this.unit}`;
    }
}

class KeywordCssLength extends CssLength {
    readonly keyword: CssLengthKeyword;

    constructor(keyword: CssLengthKeyword) {
        super();
        this.keyword = keyword;
    }

    toString(): string {
        return this.keyword;
    }
}
