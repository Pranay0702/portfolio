import { C, HUD, clear, hud } from "./common";

const COLS = 20;
const ROWS = 22;
const S = 12;
const DIRS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

export function createSnake(sfx) {
  let body = [{ x: 6, y: 11 }, { x: 5, y: 11 }, { x: 4, y: 11 }, { x: 3, y: 11 }];
  let dir = DIRS.right;
  let turns = [];
  let tick = 0;
  let food;

  const onBody = (x, y, cells = body) => cells.some((p) => p.x === x && p.y === y);
  // The tail moves out of the way, so it doesn't count as an obstacle.
  const blocked = (x, y) =>
    x < 0 || y < 0 || x >= COLS || y >= ROWS || onBody(x, y, body.slice(0, -1));

  function placeFood() {
    const free = [];
    for (let y = 0; y < ROWS; y++)
      for (let x = 0; x < COLS; x++) if (!onBody(x, y)) free.push({ x, y });
    food = free[Math.floor(Math.random() * free.length)];
  }
  placeFood();

  function roomFrom(start) {
    const seen = new Set([start.y * COLS + start.x]);
    const queue = [start];
    while (queue.length && seen.size < body.length + 8) {
      const p = queue.pop();
      for (const d of Object.values(DIRS)) {
        const n = { x: p.x + d.x, y: p.y + d.y };
        const key = n.y * COLS + n.x;
        if (!blocked(n.x, n.y) && !seen.has(key)) {
          seen.add(key);
          queue.push(n);
        }
      }
    }
    return seen.size;
  }

  const game = {
    score: 0,
    over: false,

    step({ hit }) {
      for (const name in DIRS) {
        if (!hit[name] || turns.length >= 2) continue;
        const d = DIRS[name];
        const from = turns.at(-1) ?? dir;
        if (d.x !== -from.x || d.y !== -from.y) turns.push(d);
      }
      if (++tick < Math.max(5, 10 - Math.floor(body.length / 8))) return;
      tick = 0;
      dir = turns.shift() ?? dir;
      const head = { x: body[0].x + dir.x, y: body[0].y + dir.y };
      const eats = head.x === food.x && head.y === food.y;
      if (blocked(head.x, head.y)) {
        sfx.lose();
        game.over = true;
        return;
      }
      body.unshift(head);
      if (eats) {
        game.score += 10;
        sfx.eat();
        if (body.length === COLS * ROWS) game.over = true;
        else placeFood();
      } else body.pop();
    },

    draw(ctx, best) {
      clear(ctx);
      ctx.fillStyle = C.grid;
      for (let y = 0; y < ROWS; y++)
        for (let x = y % 2; x < COLS; x += 2) ctx.fillRect(x * S, HUD + y * S, S, S);
      if (food) {
        const [x, y] = [food.x * S, HUD + food.y * S];
        ctx.fillStyle = C.red;
        ctx.fillRect(x + 2, y + 3, 8, 7);
        ctx.fillRect(x + 3, y + 2, 6, 9);
        ctx.fillStyle = C.cream;
        ctx.fillRect(x + 4, y + 4, 2, 2);
        ctx.fillStyle = C.teal;
        ctx.fillRect(x + 6, y, 2, 3);
      }
      body.forEach((p, i) => {
        const [x, y] = [p.x * S, HUD + p.y * S];
        ctx.fillStyle = i % 4 < 2 ? C.yellow : C.orange;
        ctx.fillRect(x, y, S, S);
        ctx.fillStyle = "rgba(255,255,255,.25)";
        ctx.fillRect(x, y, S, 2);
      });
      const [hx, hy] = [body[0].x * S, HUD + body[0].y * S];
      ctx.fillStyle = C.bg;
      const eyes = dir.x
        ? [[dir.x > 0 ? 7 : 2, 2], [dir.x > 0 ? 7 : 2, 7]]
        : [[2, dir.y > 0 ? 7 : 2], [7, dir.y > 0 ? 7 : 2]];
      eyes.forEach(([x, y]) => ctx.fillRect(hx + x, hy + y, 3, 3));
      hud(ctx, game, best);
    },

    bot() {
      const head = body[0];
      const options = Object.entries(DIRS)
        .filter(([, d]) => !(d.x === -dir.x && d.y === -dir.y))
        .map(([name, d]) => ({ name, x: head.x + d.x, y: head.y + d.y }))
        .filter((o) => !blocked(o.x, o.y))
        .map((o) => ({
          ...o,
          cost:
            Math.abs(o.x - food.x) + Math.abs(o.y - food.y) +
            (roomFrom(o) < body.length ? 1000 : 0),
        }))
        .sort((a, b) => a.cost - b.cost);
      turns = [];
      return { held: {}, hit: options[0] ? { [options[0].name]: true } : {} };
    },
  };
  return game;
}
