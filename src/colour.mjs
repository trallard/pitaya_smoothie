// Colour maths: contrast (WCAG 2.x), transparency and OKLCH.

export const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const opacityOf = (hex) => (hex.length > 7 ? parseInt(hex.slice(7), 16) / 255 : 1);
const linear = (rgb) =>
  rgb.map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });

// Flattens colours listed from top to bottom; the last one must be solid.
export function flatten([top, ...below]) {
  if (!below.length) return channels(top);
  const under = flatten(below);
  return channels(top).map((c, i) => c * opacityOf(top) + under[i] * (1 - opacityOf(top)));
}

function luminance(rgb) {
  const [r, g, b] = linear(rgb);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export function oklch(hex) {
  const [r, g, b] = linear(channels(hex));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const chroma = Math.hypot(A, B);
  return {
    lightness: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    chroma,
    hue: chroma < 0.0001 ? 0 : ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360, // Greys have no hue
  };
}
