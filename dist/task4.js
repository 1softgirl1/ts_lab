"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const initial = ["js", "ts"];
function addTag(s, newTag) {
    return [...s, newTag];
}
function removeTag(s, tagToRemove) {
    return s.filter(t => t !== tagToRemove);
}
function mergeTags(tags1, tags2) {
    return [...tags1, ...tags2];
}
const withReact = addTag(initial, "react");
console.log(initial);
console.log(withReact);
const withoutJs = removeTag(initial, "js");
console.log(initial);
console.log(withoutJs);
const moreTags = ["node", "express"];
const merged = mergeTags(initial, moreTags);
console.log(initial);
console.log(merged);
//# sourceMappingURL=task4.js.map