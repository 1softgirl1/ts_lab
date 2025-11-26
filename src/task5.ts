function applyPipeline<T>(value: T, ...fns: Array<(arg: any) => any>): unknown {
    return fns.reduce((acc, fn) => fn(acc), value);
}

const square = (n: number) => n * n;
const toString = (n: number) => String(n);
const output = (s: string) => `Результат вычислений: ${s}`;

const result = applyPipeline(
    5,
    square,
    toString,
    output
);

console.log(result);


