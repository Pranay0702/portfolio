import { C, HUD, SCREEN_H, clear, hud, text } from "./common";

const COLS = 10;
const ROWS = 20;
const S = 13;
const OX = 6;
const OY = HUD + 2;
const PIECES = [
  { color: C.sky, cells: ["....", "####", "....", "...."] },
  { color: C.yellow, cells: ["##", "##"] },
  { color: C.orange, cells: [".#.", "###", "..."] },
  { color: C.teal, cells: [".##", "##.", "..."] },
  { color: C.red, cells: ["##.", ".##", "..."] },
  { color: C.cream, cells: ["#..", "###", "..."] },
  { color: C.grey, cells: ["..#", "###", "..."] },
].map((p) => ({ ...p, cells: p.cells.map((r) => [...r].map((ch) => ch === "#")) }));

const rotate = (m) => m.map((_, y) => m.map((_, x) => m[m.length - 1 - x][y]));

export function createFullStack(sfx) {
  let grid = Array.from({ length: ROWS }, () => Array(COLS).fill(null));
  let bag = [];
  let piece;
  let next = draw1();
  let fall = 0;
  let slide = 0;
  let lines = 0;
  let plan = null;
  let botWait = 0;

  function draw1() {
    if (!bag.length) {
      bag = PIECES.map((_, i) => i);
      for (let i = bag.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
    }
    return PIECES[bag.pop()];
  }

  const fits = (cells, px, py) =>
    cells.every((row, y) =>
      row.every((on, x) => {
        if (!on) return true;
        const [gx, gy] = [px + x, py + y];
        return gx >= 0 && gx < COLS && gy < ROWS && (gy < 0 || !grid[gy][gx]);
      }),
    );
  const dropY = (cells, x, y) => {
    while (fits(cells, x, y + 1)) y++;
    return y;
  };
  const level = () => 1 + Math.floor(lines / 10);

  function spawn() {
    piece = { ...next, x: Math.floor((COLS - next.cells.length) / 2), y: next.cells.length === 4 ? -1 : 0 };
    next = draw1();
    fall = 0;
    plan = null;
    if (!fits(piece.cells, piece.x, piece.y)) {
      game.over = true;
      sfx.lose();
    }
  }

  function lock() {
    let out = false;
    piece.cells.forEach((row, y) =>
      row.forEach((on, x) => {
        if (!on) return;
        if (piece.y + y < 0) out = true;
        else grid[piece.y + y][piece.x + x] = piece.color;
      }),
    );
    if (out) {
      game.over = true;
      sfx.lose();
      return;
    }
    const kept = grid.filter((row) => row.some((c) => !c));
    const cleared = ROWS - kept.length;
    if (cleared) {
      game.score += [0, 100, 300, 500, 800][cleared] * level();
      lines += cleared;
      grid = [...Array.from({ length: cleared }, () => Array(COLS).fill(null)), ...kept];
      sfx.clear();
    } else sfx.hit();
    spawn();
  }

  function tryMove(dx) {
    if (fits(piece.cells, piece.x + dx, piece.y)) piece.x += dx;
  }
  function tryTurn() {
    const cells = rotate(piece.cells);
    const kick = [0, -1, 1, -2, 2].find((k) => fits(cells, piece.x + k, piece.y));
    if (kick === undefined) return;
    piece.cells = cells;
    piece.x += kick;
    sfx.blip();
  }

  // Scores a landing spot: low stacks, no holes, smooth top.
  function rate(cells, px, py) {
    const g = grid.map((r) => r.map(Boolean));
    cells.forEach((row, y) => row.forEach((on, x) => { if (on && py + y >= 0) g[py + y][px + x] = true; }));
    const left = g.filter((r) => !r.every(Boolean));
    const cleared = ROWS - left.length;
    let height = 0, holes = 0, bumps = 0, prev = null;
    for (let x = 0; x < COLS; x++) {
      const top = left.findIndex((r) => r[x]);
      const h = top < 0 ? 0 : left.length - top;
      for (let y = top; top >= 0 && y < left.length; y++) if (!left[y][x]) holes++;
      height += h;
      if (prev !== null) bumps += Math.abs(h - prev);
      prev = h;
    }
    return cleared * 0.76 - height * 0.51 - holes * 0.9 - bumps * 0.18;
  }

  function block(ctx, x, y, color, s = S) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, s - 1, s - 1);
    ctx.fillStyle = "rgba(255,255,255,.35)";
    ctx.fillRect(x, y, s - 1, 2);
    ctx.fillStyle = "rgba(0,0,0,.25)";
    ctx.fillRect(x, y + s - 3, s - 1, 2);
  }

  const game = {
    score: 0,
    over: false,

    step({ held, hit }) {
      if (hit.up) tryTurn();
      const dx = (held.right ? 1 : 0) - (held.left ? 1 : 0);
      if (hit.left || hit.right) {
        tryMove(hit.right ? 1 : -1);
        slide = 0;
      } else if (dx) {
        if (++slide > 10 && slide % 3 === 0) tryMove(dx);
      } else slide = 0;
      if (hit.a) {
        const y = dropY(piece.cells, piece.x, piece.y);
        game.score += y - piece.y;
        piece.y = y;
        lock();
        return;
      }
      const pace = Math.max(4, 48 - (level() - 1) * 5);
      if (++fall < (held.down ? Math.min(3, pace) : pace)) return;
      fall = 0;
      if (fits(piece.cells, piece.x, piece.y + 1)) piece.y++;
      else lock();
    },

    draw(ctx, best) {
      clear(ctx);
      ctx.fillStyle = C.grid;
      ctx.fillRect(OX - 2, OY - 2, COLS * S + 3, ROWS * S + 3);
      ctx.fillStyle = C.bg;
      ctx.fillRect(OX, OY, COLS * S - 1, ROWS * S - 1);
      grid.forEach((row, y) => row.forEach((c, x) => c && block(ctx, OX + x * S, OY + y * S, c)));
      const ghost = game.over ? piece.y : dropY(piece.cells, piece.x, piece.y);
      piece.cells.forEach((row, y) =>
        row.forEach((on, x) => {
          if (!on) return;
          const px = OX + (piece.x + x) * S;
          if (ghost + y >= 0) {
            ctx.strokeStyle = C.grey;
            ctx.strokeRect(px + 0.5, OY + (ghost + y) * S + 0.5, S - 2, S - 2);
          }
          if (piece.y + y >= 0) block(ctx, px, OY + (piece.y + y) * S, piece.color);
        }),
      );
      text(ctx, "NEXT", 156, 32, C.grey);
      next.cells.forEach((row, y) =>
        row.forEach((on, x) => on && block(ctx, 156 + x * S, 46 + y * S, next.color)),
      );
      text(ctx, "LINES", 156, 120, C.grey);
      text(ctx, String(lines), 156, 134);
      text(ctx, "LEVEL", 156, 160, C.grey);
      text(ctx, String(level()), 156, 174);
      ["UI", "API", "DB"].forEach((label, i) => {
        const y = SCREEN_H - 62 + i * 19;
        ctx.fillStyle = [C.red, C.orange, C.teal][i];
        ctx.fillRect(156, y, 72, 16);
        text(ctx, label, 192, y + 4, C.bg, "center");
      });
      hud(ctx, game, best);
    },

    bot() {
      const idle = { held: {}, hit: {} };
      if (++botWait < 7) return idle;
      botWait = 0;
      if (!plan) {
        let cells = piece.cells;
        for (let turns = 0; turns < 4; turns++) {
          for (let x = -2; x < COLS; x++) {
            if (!fits(cells, x, piece.y)) continue;
            const value = rate(cells, x, dropY(cells, x, piece.y));
            if (!plan || value > plan.value) plan = { value, x, turns };
          }
          cells = rotate(cells);
        }
        if (!plan) return idle;
      }
      if (plan.turns > 0) {
        plan.turns--;
        return { held: {}, hit: { up: true } };
      }
      if (piece.x !== plan.x) return { held: {}, hit: { [piece.x < plan.x ? "right" : "left"]: true } };
      return { held: { down: true }, hit: { a: true } };
    },
  };
  spawn();
  return game;
}
