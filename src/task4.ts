const initial: readonly string[] = ["js", "ts"];



function addTag(s: readonly string[], newTag: string ): string[] {
    return  [...s, newTag];
}

function removeTag(s: readonly string[], tagToRemove: string ): string[] {
    return s.filter(t => t !== tagToRemove);
}

function mergeTags(tags1: readonly string[], tags2: readonly string[]): string[] {
    return  [...tags1, ...tags2]
}

const withReact = addTag(initial, "react");
console.log(initial)
console.log(withReact)

const withoutJs = removeTag(initial, "js");
console.log(initial)
console.log(withoutJs)

const moreTags: readonly string[] = ["node", "express"];
const merged = mergeTags(initial, moreTags);
console.log(initial)
console.log(merged)