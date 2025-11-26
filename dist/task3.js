"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function isUserId(value) {
    if (typeof value !== "string")
        return false;
    const regex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return regex.test(value);
}
function getUserProfile(id) {
    console.log("Пользователь с таким UserId существует");
}
const input = "36b8f84d-df4e-4d49-b662-bcde71a8764f";
if (isUserId(input)) {
    getUserProfile(input);
}
else {
    console.log("Это не UserId");
}
//# sourceMappingURL=task3.js.map