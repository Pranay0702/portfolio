import { C, HUD, SCREEN_H, SCREEN_W, clear, hud, overlaps, text } from "./common";

const COLORS = [C.red, C.orange, C.yellow, C.cream, C.sky, C.teal];
// One wall per level, then they repeat faster. "#" is a brick.
const WALLS = [
  ["##########", "##########", "##########", "##########", "##########", "##########"],
  ["#.#.#.#.#.", ".#.#.#.#.#", "#.#.#.#.#.", ".#.#.#.#.#", "#.#.#.#.#.", ".#.#.#.#.#"],
  ["....##....", "...####...", "..######..", ".########.", "##########", "##..##..##"],
  ["##########", "#........#", "#.######.#", "#.######.#", "#........#", "##########"],
];
const PADDLE_Y = SCREEN_H - 20;

export function createFirewall(sfx) {
  const paddle = { x: 98, y: PADDLE_Y, w: 44, h: 6 };
  let ball;
  let bricks;
  let level = 0;
  let stuck = true;
  let aim = 0;

  function build() {
    bricks = [];
    WALLS[level % WALLS.length].forEach((row, r) =>
      [...row].forEach((ch, c) => {
        if (ch === "#") bricks.push({ x: 5 + c * 23, y: HUD + 24 + r * 11, w: 22, h: 10, r });
      }),
    );
  }
  function serve() {
    stuck = true;
    ball = { x: 0, y: 0, w: 5, h: 5, vx: 0, vy: 0 };
  }
  build();
  serve();

  const speed = () => Math.min(3.6, 2.1 + level * 0.25);
  function send(angle) {
    ball.vx = Math.sin(angle) * speed();
    ball.vy = -Math.cos(angle) * speed();
  }

  // Move one axis at a time so the ball always bounces off the side it touched.
  function move(axis, amount) {
    ball[axis] += amount;
    const v = axis === "x" ? "vx" : "vy";
    const i = bricks.findIndex((b) => overlaps(ball, b));
    if (i >= 0) {
      const [b] = bricks.splice(i, 1);
      ball[axis] -= amount;
      ball[v] *= -1;
      game.score += (6 - b.r) * 5;
      sfx.eat();
    }
  }

  const game = {
    score: 0,
    lives: 3,
    over: false,

    step({ held, hit }) {
      if (held.left) paddle.x -= 3.4;
      if (held.right) paddle.x += 3.4;
      paddle.x = Math.max(2, Math.min(SCREEN_W - paddle.w - 2, paddle.x));
      if (stuck) {
        ball.x = paddle.x + paddle.w / 2 - 2.5;
        ball.y = PADDLE_Y - 6;
        if (!hit.a) return;
        stuck = false;
        sfx.blip();
        send(0.4);
      }
      for (let i = 0; i < 2; i++) {
        move("x", ball.vx / 2);
        move("y", ball.vy / 2);
        if (ball.x < 0) { ball.x = 0; ball.vx = Math.abs(ball.vx); }
        if (ball.x > SCREEN_W - 5) { ball.x = SCREEN_W - 5; ball.vx = -Math.abs(ball.vx); }
        if (ball.y < HUD) { ball.y = HUD; ball.vy = Math.abs(ball.vy); }
        if (ball.vy > 0 && overlaps(ball, paddle)) {
          const offset = (ball.x + 2.5 - (paddle.x + paddle.w / 2)) / (paddle.w / 2);
          ball.y = PADDLE_Y - 5;
          send(Math.max(-1, Math.min(1, offset)) * 1.05);
          aim = (Math.random() - 0.5) * paddle.w * 0.8;
          sfx.blip();
        }
      }
      if (ball.y > SCREEN_H) {
        sfx.lose();
        if (--game.lives <= 0) game.over = true;
        else serve();
      } else if (!bricks.length) {
        level++;
        sfx.clear();
        build();
        serve();
      }
    },

    draw(ctx, best) {
      clear(ctx);
      for (const b of bricks) {
        ctx.fillStyle = COLORS[b.r];
        ctx.fillRect(b.x, b.y, b.w, b.h);
        ctx.fillStyle = "rgba(255,255,255,.35)";
        ctx.fillRect(b.x, b.y, b.w, 2);
        ctx.fillStyle = "rgba(0,0,0,.25)";
        ctx.fillRect(b.x, b.y + b.h - 2, b.w, 2);
      }
      ctx.fillStyle = C.sky;
      ctx.fillRect(Math.round(paddle.x), paddle.y, paddle.w, paddle.h);
      ctx.fillStyle = C.red;
      ctx.fillRect(Math.round(paddle.x), paddle.y, 7, paddle.h);
      ctx.fillRect(Math.round(paddle.x) + paddle.w - 7, paddle.y, 7, paddle.h);
      ctx.fillStyle = C.cream;
      ctx.fillRect(Math.round(ball.x), Math.round(ball.y), 5, 5);
      if (stuck) text(ctx, `LEVEL ${level + 1}`, SCREEN_W / 2, 170, C.grey, "center");
      hud(ctx, game, best);
    },

    bot() {
      const held = {};
      const gap = ball.x + 2.5 + aim - (paddle.x + paddle.w / 2);
      if (gap < -4) held.left = true;
      if (gap > 4) held.right = true;
      return { held, hit: { a: stuck } };
    },
  };
  return game;
}
