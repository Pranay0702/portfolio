// Helpers for the pixel-art backgrounds. Everything is drawn small and scaled up by CSS.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// Ordered dithering: how old consoles faked a gradient with a handful of colours.
export const dither = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

export const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));

// Same seed, same picture, so nothing jumps around when the window is resized.
export function random(seed) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function layer(w, h) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  const box = (color, x, y, bw, bh) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(bw), Math.round(bh));
  };
  return { canvas, ctx, box };
}

// Fills the layer pixel by pixel. pick(x, y) returns a position along the ramp of colours.
export function shade({ canvas, ctx }, ramp, pick) {
  const { width: w, height: h } = canvas;
  const colors = ramp.map(hex);
  const image = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const t = Math.max(0, Math.min(colors.length - 1, pick(x, y)));
      const i = Math.floor(t);
      const c = colors[t - i > dither(x, y) ? i + 1 : i];
      image.data.set([c[0], c[1], c[2], 255], (y * w + x) * 4);
    }
  ctx.putImageData(image, 0, 0);
}

// A patch of light made of loose pixels.
export function glow(box, cx, cy, radius, color) {
  for (let y = -radius; y <= radius; y++)
    for (let x = -radius; x <= radius; x++) {
      const d = Math.hypot(x, y) / radius;
      if (d < 1 && (1 - d) * 0.75 > dither(cx + x + 64, cy + y + 64)) box(color, cx + x, cy + y, 1, 1);
    }
}

export function stamp(box, rows, x, y, colors) {
  rows.forEach((row, j) =>
    [...row].forEach((ch, i) => ch !== "." && box(colors[ch], x + i, y + j, 1, 1)),
  );
}
