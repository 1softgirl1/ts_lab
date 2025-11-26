"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var ColorName;
(function (ColorName) {
    ColorName[ColorName["Black"] = 0] = "Black";
    ColorName[ColorName["White"] = 1] = "White";
    ColorName[ColorName["Red"] = 2] = "Red";
    ColorName[ColorName["Blue"] = 3] = "Blue";
    ColorName[ColorName["Yellow"] = 4] = "Yellow";
})(ColorName || (ColorName = {}));
function rgbToHex(rgb) {
    return ("#" +
        rgb
            .map((value) => value.toString(16).padStart(2, "0"))
            .join("")
            .toUpperCase());
}
const colorMap = {
    [ColorName.Black]: [0, 0, 0],
    [ColorName.White]: [255, 255, 255],
    [ColorName.Red]: [255, 0, 0],
    [ColorName.Blue]: [0, 0, 255],
    [ColorName.Yellow]: [255, 255, 0],
};
function getColor(color) {
    const rgb = colorMap[color];
    return { rgb, hex: rgbToHex(rgb) };
}
console.log(getColor(ColorName.Black));
//# sourceMappingURL=task2.js.map