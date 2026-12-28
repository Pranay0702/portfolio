// Every game draws on the same small screen, scaled up by CSS.
export const SCREEN_W = 240;
export const SCREEN_H = 280;
export const HUD = 16;

export const C = {
  bg: "#160b1e",
  grid: "#22142c",
  cream: "#ffeccb",
  yellow: "#f7bd33",
  orange: "#f5832f",
  red: "#e8452f",
  teal: "#35b5a6",
  sky: "#9fe0d6",
  grey: "#8f7f99",
};

export function text(ctx, str, x, y, color = C.cream, align = "left") {
  ctx.font = '8px "Press Start 2P", monospace';
  ctx.textAlign = align;
  ctx.textBaseline = "top";
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}

export function clear(ctx) {
  ctx.fillStyle = C.bg;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
}

export function hud(ctx, game, best) {
  text(ctx, String(game.score).padStart(5, "0"), 4, 4);
  text(ctx, `BEST ${Math.max(best, game.score)}`, SCREEN_W - 4, 4, C.yellow, "right");
  for (let i = 0; i < (game.lives ?? 0); i++) {
    ctx.fillStyle = C.red;
    ctx.fillRect(56 + i * 9, 5, 6, 6);
  }
}

export function sprite(ctx, rows, x, y, color) {
  ctx.fillStyle = color;
  rows.forEach((row, j) => {
    for (let i = 0; i < row.length; i++) {
      if (row[i] !== ".") ctx.fillRect(Math.round(x) + i, Math.round(y) + j, 1, 1);
    }
  });
}

export const overlaps = (a, b) =>
  a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
