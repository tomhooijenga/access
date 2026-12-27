/// <reference lib="es2015.iterable" />

export const access: Handler & {
    register(type: Function, handler: Partial<Handler>): void;
    unregister(type: Function | undefined): void;
};

export default access;

export type Handler = {
    get(obj: any, key: any): any;
    set<T>(obj: T, key: any, value: any): T;
    has(obj: any, key: any): boolean;
    delete(obj: any, key: any): boolean;
    clear(obj: any, key: any): void;
    size(obj: any): number;
    keys(obj: any): IterableIterator<any>
    values(obj: any): IterableIterator<any>
    entries(obj: any): IterableIterator<[any, any]>
}

export const types: Map<Function | undefined, Partial<Handler>>;

export function wrap(obj: any): {
    get(key: any): any;
    set(key: any, value: any): any;
    has(key: any): boolean;
    delete(key: any): boolean;
    clear(key: any): void;
    readonly size: number;
    keys(): IterableIterator<any>
    values(): IterableIterator<any>
    entries(): IterableIterator<[any, any]>
    [Symbol.iterator]: IterableIterator<[any, any]>
};

// Structural subset of DOMTokenList for environments without lib.dom.
interface TokenList {
    readonly length: number;
    value: string;
    contains(token: string): boolean;
    add(...tokens: string[]): void;
    remove(...tokens: string[]): void;
}

type EnumerableSet = Set<any> | any[] | TokenList;
type SetTarget = EnumerableSet | WeakSet<any>;
type SetValue<T> = T extends TokenList ? string :
    T extends Array<infer V> ? V :
    T extends Set<infer V> ? V :
    T extends WeakSet<infer V> ? V : never;

export const setAccess: {
    add<T extends SetTarget>(obj: T, value: SetValue<T>): T;
    has<T extends SetTarget>(obj: T, value: SetValue<T>): boolean;
    delete<T extends SetTarget>(obj: T, value: SetValue<T>): boolean;
    clear(obj: EnumerableSet): void;
    size(obj: EnumerableSet): number;
    keys<T extends EnumerableSet>(obj: T): IterableIterator<SetValue<T>>;
    values<T extends EnumerableSet>(obj: T): IterableIterator<SetValue<T>>;
    entries<T extends EnumerableSet>(obj: T): IterableIterator<[SetValue<T>, SetValue<T>]>;
};
