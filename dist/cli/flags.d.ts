type Flag = {
    default?: string;
    description: string;
    example?: string;
    examples?: string[];
    longName: string;
    shortName?: string;
    values?: readonly string[];
};
export declare const FLAGS: ({
    description: string;
    longName: string;
    example?: undefined;
    examples?: undefined;
    shortName?: undefined;
    values?: undefined;
    default?: undefined;
} | {
    description: string;
    example: string;
    longName: string;
    examples?: undefined;
    shortName?: undefined;
    values?: undefined;
    default?: undefined;
} | {
    example?: undefined;
    default: string;
    description: string;
    longName: string;
    values: string[];
    examples?: undefined;
    shortName?: undefined;
} | {
    example?: undefined;
    description: string;
    longName: string;
    values: string[];
    examples?: undefined;
    shortName?: undefined;
    default?: undefined;
} | {
    example?: undefined;
    description: string;
    examples: string[];
    longName: string;
    shortName?: undefined;
    values?: undefined;
    default?: undefined;
} | {
    example?: undefined;
    examples?: undefined;
    description: string;
    longName: string;
    shortName: string;
    values?: undefined;
    default?: undefined;
} | {
    example?: undefined;
    examples?: undefined;
    shortName?: undefined;
    default: string;
    description: string;
    longName: string;
    values: readonly ["debug", "info", "warn", "error", "silent"];
} | {
    example?: undefined;
    examples?: undefined;
    shortName?: undefined;
    values?: undefined;
    default: string;
    description: string;
    longName: string;
})[];
export declare const serializeFlags: (flags: Flag[]) => string;
export {};
