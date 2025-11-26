"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function chunkArray(items, chunkSize) {
    if (chunkSize <= 0) {
        throw new Error("chunkSize должен быть больше нуля");
    }
    let result = [];
    for (let i = 0; i < items.length; i += chunkSize) {
        result.push(items.slice(i, i + chunkSize));
    }
    return result;
}
const numbers = [1, 2, 3, 4, 5, 6, 7];
const chunks = chunkArray(numbers, 3);
console.log(chunks);
//# sourceMappingURL=task7.js.map