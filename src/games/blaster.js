import { C, SCREEN_H, SCREEN_W, clear, hud, overlaps, sprite } from "./common";

const BUGS = [
  [
    ["..#.....#..", "...#...#...", "..#######..", ".##.###.##.", "###########", "#.#######.#", "#.#.....#.#", "...##.##..."],
    ["..#.....#..", "#..#...#..#", "#.#######.#", "###.###.###", "###########", ".#########.", "..#.....#..", ".#.......#."],
  ],
  [
    ["....###....", "..#######..", ".#########.", ".##..#..##.", ".#########.", "...#.#.#...", "..#.#.#.#..", ".#.......#."],
    ["....###....", "..#######..", ".#########.", ".##..#..##.", ".#########.", "...#.#.#...", "..#.....#..", "...#...#..."],
  ],
];
const SHIP = ["......#......", ".....###.....", ".....###.....", ".###########.", "#############", "#############", "##.##...##.##"];
const ROW_COLORS = [C.red, C.orange, C.yellow, C.teal];
const COLS = 7;
const SHIP_Y = SCREEN_H - 18;

export function createBlaster(sfx) {
  let ship = { x: SCREEN_W / 2 - 6, y: SHIP_Y, w: 13, h: 7 };
  let shots = [];
  let bombs = [];
  let sparks = [];
  let bugs = [];
  let heading = 1;
  let wait = 0;
  let cooldown = 0;
  let shield = 0;
  let pose = 0;
  let wave = 0;
  let clock = 0;
  const stars = Array.from({ length: 40 }, () => ({
    x: Math.floor(Math.random() * SCREEN_W),
    y: Math.random() * SCREEN_H,
    v: 0.1 + Math.random() * 0.4,
  }));

  function nextWave() {
    wave++;
    heading = 1;
    bombs = [];
    bugs = [];
    const top = 32 + Math.min(wave - 1, 5) * 10;
    for (let r = 0; r < 4; r++)
      for (let c = 0; c < COLS; c++)
        bugs.push({ x: 20 + c * 25, y: top + r * 18, w: 11, h: 8, r });
  }
  nextWave();

  function burst(x, y, color) {
    for (let i = 0; i < 10; i++)
      sparks.push({ x, y, vx: (Math.random() - 0.5) * 3, vy: (Math.random() - 0.5) * 3, life: 20, color });
  }

  function marchBugs() {
    const atEdge = bugs.some((b) => (heading > 0 ? b.x + b.w + 4 > SCREEN_W - 4 : b.x - 4 < 4));
    if (atEdge) {
      heading *= -1;
      bugs.forEach((b) => (b.y += 7));
    } else bugs.forEach((b) => (b.x += heading * 4));
    pose ^= 1;
  }

  const game = {
    score: 0,
    lives: 3,
    over: false,

    step({ held }) {
      clock++;
      if (held.left) ship.x -= 2;
      if (held.right) ship.x += 2;
      ship.x = Math.max(4, Math.min(SCREEN_W - 17, ship.x));
      if (cooldown) cooldown--;
      if (shield) shield--;
      if (held.a && !cooldown && shots.length < 3) {
        shots.push({ x: ship.x + 6, y: ship.y - 5, w: 2, h: 6 });
        cooldown = 16;
        sfx.shoot();
      }
      stars.forEach((s) => (s.y = (s.y + s.v) % SCREEN_H));
      sparks.forEach((s) => { s.x += s.vx; s.y += s.vy; s.life--; });
      sparks = sparks.filter((s) => s.life > 0);

      if (++wait >= Math.max(3, bugs.length + 6 - wave * 2)) {
        wait = 0;
        marchBugs();
      }
      if (bugs.length && Math.random() < 0.012 + wave * 0.004 && bombs.length < 3 + wave) {
        const b = bugs[Math.floor(Math.random() * bugs.length)];
        bombs.push({ x: b.x + 5, y: b.y + 8, w: 2, h: 5 });
      }

      shots.forEach((s) => (s.y -= 4));
      bombs.forEach((b) => (b.y += 1.4 + wave * 0.1));
      for (const s of shots) {
        const i = bugs.findIndex((b) => overlaps(s, b));
        if (i < 0) continue;
        const [b] = bugs.splice(i, 1);
        s.y = -99;
        game.score += (4 - b.r) * 10;
        burst(b.x + 5, b.y + 4, ROW_COLORS[b.r]);
        sfx.hit();
      }
      shots = shots.filter((s) => s.y > 14);

      const struck = !shield && bombs.find((b) => overlaps(b, ship));
      if (struck) {
        struck.y = SCREEN_H + 9;
        game.lives--;
        shield = 90;
        burst(ship.x + 6, ship.y, C.cream);
        sfx.lose();
      }
      bombs = bombs.filter((b) => b.y < SCREEN_H);
      if (game.lives <= 0 || bugs.some((b) => b.y + b.h >= SHIP_Y)) game.over = true;
      else if (!bugs.length) {
        sfx.clear();
        nextWave();
      }
    },

    draw(ctx, best) {
      clear(ctx);
      ctx.fillStyle = C.grey;
      stars.forEach((s) => ctx.fillRect(s.x, Math.floor(s.y), 1, 1));
      bugs.forEach((b) => sprite(ctx, BUGS[b.r % 2][pose], b.x, b.y, ROW_COLORS[b.r]));
      ctx.fillStyle = C.cream;
      shots.forEach((s) => ctx.fillRect(s.x, Math.round(s.y), s.w, s.h));
      ctx.fillStyle = C.red;
      bombs.forEach((b) => ctx.fillRect(b.x, Math.round(b.y), b.w, b.h));
      sparks.forEach((s) => {
        ctx.fillStyle = s.color;
        ctx.fillRect(Math.round(s.x), Math.round(s.y), 2, 2);
      });
      if (!shield || clock % 10 < 6) sprite(ctx, SHIP, ship.x, ship.y, C.sky);
      ctx.fillStyle = C.teal;
      ctx.fillRect(0, SCREEN_H - 6, SCREEN_W, 1);
      hud(ctx, game, best);
    },

    bot() {
      const mid = ship.x + 6;
      const held = { a: true };
      const threat = bombs.find((b) => Math.abs(b.x - mid) < 12 && b.y > SHIP_Y - 60);
      if (threat) {
        const goRight = mid < 24 || (threat.x <= mid && mid < SCREEN_W - 24);
        held[goRight ? "right" : "left"] = true;
        return { held, hit: {} };
      }
      const target = bugs.reduce(
        (a, b) => (!a || Math.abs(b.x + 5 - mid) - b.y < Math.abs(a.x + 5 - mid) - a.y ? b : a),
        null,
      );
      const aim = target ? target.x + 5 + heading * 6 : mid;
      if (aim < mid - 3) held.left = true;
      if (aim > mid + 3) held.right = true;
      return { held, hit: {} };
    },
  };
  return game;
}
