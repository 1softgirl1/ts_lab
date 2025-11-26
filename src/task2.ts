
type RGBColor = [number, number, number]
enum ColorName {Black, White, Red, Blue, Yellow }

function rgbToHex(rgb: RGBColor): string {
    return (
        "#" +
        rgb
            .map((value) => value.toString(16).padStart(2, "0"))
            .join("")
            .toUpperCase()
    );

}
const colorMap: Record<ColorName, RGBColor> = {
    [ColorName.Black]: [0, 0, 0],
    [ColorName.White]: [255, 255, 255],
    [ColorName.Red]: [255, 0, 0],
    [ColorName.Blue]: [0, 0, 255],
    [ColorName.Yellow]: [255, 255, 0],
};

function getColor(color: ColorName): { rgb: RGBColor; hex: string } {
    const rgb = colorMap[color];
    return { rgb, hex: rgbToHex(rgb) };
}

console.log(getColor(ColorName.Black))