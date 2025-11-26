function formatInput(a: string): string
function formatInput(a: number): string
function formatInput(a: Date): string

function formatInput(a: string | number | Date): string {
    switch (typeof a) {
        case "string":
            return `string: ${a}`;

        case "number":
            return `number: ${a}`;

        case "object":
            if (a === null) {
                return assertNever(a);
            }

            if (a instanceof Date) {
                return `date: ${a.toLocaleDateString()}`;
            }

            return assertNever(a);
    }

    return assertNever(a);
}

function assertNever(x: never): never {
    throw new Error("Unexpected type: " + x);
}

console.log(formatInput("hello"))
console.log(formatInput(42))
console.log(formatInput(new Date()))

