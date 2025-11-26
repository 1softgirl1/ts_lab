"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function applyPipeline(value, ...fns) {
    return fns.reduce((acc, fn) => fn(acc), value);
}
const square = (n) => n * n;
const toString = (n) => String(n);
const output = (s) => `Результат вычислений: ${s}`;
const result = applyPipeline(5, square, toString, output);
console.log(result);
//# sourceMappingURL=task5.js.map