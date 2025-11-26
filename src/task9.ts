type DeepReadonly<T> =
    T extends Function ? T :
        T extends Array<infer U> ? ReadonlyArray<DeepReadonly<U>> :
            T extends object ? { readonly [K in keyof T]: DeepReadonly<T[K]> } :
                T;

function deepFreeze<T>(obj: T): DeepReadonly<T> {
    if (obj === null || typeof obj !== 'object') return obj as DeepReadonly<T>;

    Object.getOwnPropertyNames(obj).forEach((prop) => {
        const value = (obj as any)[prop];
        if (typeof value === 'object' && value !== null) {
            deepFreeze(value);
        }
    });

    return Object.freeze(obj) as DeepReadonly<T>;

}

const user = {
    id: "1",
    profile: {
        name: "Alice",
        address: { city: "NY", zip: 10001 }
    },
    tags: ["admin", "editor"]
};

const frozenUser = deepFreeze(user);

console.log(frozenUser);
