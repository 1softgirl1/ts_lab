"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function deepFreeze(obj) {
    if (obj === null || typeof obj !== 'object')
        return obj;
    Object.getOwnPropertyNames(obj).forEach((prop) => {
        const value = obj[prop];
        if (typeof value === 'object' && value !== null) {
            deepFreeze(value);
        }
    });
    return Object.freeze(obj);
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
//# sourceMappingURL=task9.js.map