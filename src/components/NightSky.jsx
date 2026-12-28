import { useEffect, useRef } from "react";
import { COLORS, sprites } from "../data/sprites";
import { prefersStill } from "../lib/loop";
import { dither, glow, layer, random, shade, stamp } from "../lib/pixels";

const SKY = ["#070b18", "#0a1226", "#0e1c38", "#14294c", "#1c3c60", "#2c5872", "#5d7f82", "#c79a72"];
const FLAGS = ["#4d86d6", "#f1ead6", "#d9483b", "#4aa564", "#f0b93c"];
const PAD = 14; // spare pixels each side, so layers can slide without showing an edge

function buildSky(w, h, moon) {
  const sky = layer(w, h);
  shade(sky, SKY, (x, y) => {
    const d = Math.hypot(x - moon.x, y - moon.y);
    return ((y / (h * 0.88)) ** 1.35) * (SKY.length - 1) + Math.max(0, 2.2 * (1 - d / (moon.r * 4)));
  });
  for (let y = -moon.r; y <= moon.r; y++) {
    const half = Math.floor(Math.sqrt(moon.r ** 2 - y * y));
    sky.box("#f7ecd0", moon.x - half, moon.y + y, half * 2, 1);
    sky.box("#d9c79f", moon.x - half, moon.y + y, Math.max(1, Math.round(half * 0.28)), 1);
  }
  for (const [x, y, s] of [[-5, -6, 5], [4, 3, 7], [-7, 6, 3], [7, -7, 3], [-1, 11, 3]])
    sky.box("#e2d1a8", moon.x + x, moon.y + y, s, s - 1);
  return sky.canvas;
}

function buildPeaks(w, h, peaks, colors, seed) {
  const range = layer(w, h);
  const rnd = random(seed);
  const rough = Array.from({ length: w + 1 }, () => rnd());
  for (let x = 0; x < w; x++) {
    let top = h;
    let peak = peaks[0];
    for (const p of peaks) {
      const y = p.y * h + Math.abs(x - p.x * w) * p.slope + rough[x >> 2] * 5;
      if (y < top) { top = y; peak = p; }
    }
    top = Math.round(top);
    const snow = peak.y * h + peak.snow + rough[x >> 1] * 9;
    for (let y = top; y < h; y++) {
      // The moon is on the right, so the right face of every peak catches it.
      const ridge = peak.x * w + Math.sin(y * 0.35 + peak.x * 9) * 3 + (y - top) * 0.12;
      const lit = x > ridge;
      // Moonlight fades out further down, so neighbouring peaks blend together.
      const c = y < snow ? (lit ? 0 : 1) : lit && 1 - (y - top) / 46 > dither(x, y) ? 2 : 3;
      range.box(colors[c], x, y, 1, 1);
    }
  }
  return range.canvas;
}

function buildCity(w, h, ground, stupa) {
  const city = layer(w, h);
  const { box } = city;
  const rnd = random(7);

  const house = (x, bw, bh, wall, edge, light) => {
    const y = ground - bh;
    box(wall, x, y, bw, bh);
    box(edge, x - 1, y - 2, bw + 2, 2);
    box(edge, x + bw - 1, y, 1, bh);
    if (rnd() < 0.4) box(edge, x + 3, y - 7, 5, 5); // rooftop water tank
    for (let wy = y + 4; wy < ground - 6; wy += 8)
      for (let wx = x + 3; wx < x + bw - 4; wx += 6) {
        const on = rnd() < light;
        box(on ? (rnd() < 0.5 ? "#ffb454" : "#f3d38a") : "#0a1420", wx, wy, 3, 4);
        if (on) box("#b8622f", wx, wy + 3, 3, 1);
      }
  };
  for (let x = -4; x < w; x += 9 + Math.floor(rnd() * 9))
    house(x, 12 + rnd() * 9, 24 + rnd() * 24, "#17304a", "#24476a", 0.22);
  for (let x = -8; x < w; ) {
    const bw = 15 + Math.floor(rnd() * 12);
    house(x, bw, 12 + rnd() * 17, "#0f2136", "#1d3b57", 0.45);
    x += bw + 2 + Math.floor(rnd() * 6);
  }

  const pagoda = (cx, tiers, size) => {
    let y = ground;
    box("#3a2c34", cx - size * 1.5, y - 4, size * 3, 4);
    box("#54404a", cx - size * 1.5, y - 4, size * 3, 1);
    y -= 4;
    for (let i = 0; i < tiers; i++) {
      const half = size - i * 3;
      box("#6b2f2c", cx - half, y - 9, half * 2, 9);
      box("#8d4335", cx + half - 2, y - 9, 2, 9);
      for (let dx = -half + 2; dx < half - 2; dx += 5) box("#ffb454", cx + dx, y - 6, 2, 4);
      y -= 9;
      for (let r = 0; r < 5; r++) {
        const reach = half + 7 - r * 2;
        box(r === 0 ? "#d18a4a" : r % 2 ? "#4a2530" : "#5c2e36", cx - reach, y - r, reach * 2, 1);
      }
      y -= 5;
    }
    box("#f0b93c", cx - 2, y - 2, 4, 2);
    box("#f0b93c", cx - 1, y - 7, 2, 6);
  };
  if (w > 220) {
    pagoda(Math.round(w * 0.45), 3, 15);
    pagoda(Math.round(w * 0.93), 2, 13);
  }

  // Boudhanath: terraces, white dome, the watching eyes, thirteen golden steps.
  const { x: cx, r } = stupa;
  for (let i = 0; i < 3; i++) {
    const half = r + 16 - i * 6;
    const y = ground - (i + 1) * 5;
    box("#b9b7ab", cx - half, y, half * 2, 5);
    box("#8294a0", cx - half, y, half, 5);
    box("#f7f0dc", cx - half, y, half * 2, 1);
  }
  const base = ground - 15;
  for (let y = 0; y < r * 0.86; y++) {
    const half = Math.round(r * Math.sqrt(1 - (y / (r * 0.86)) ** 2));
    for (let x = -half; x < half; x++) {
      const light = (x / r + 1) / 2 + (dither(cx + x + 64, y) - 0.5) * 0.3;
      box(light > 0.72 ? "#fff8e6" : light > 0.4 ? "#d5d2c4" : "#93a4ad", cx + x, base - y - 1, 1, 1);
    }
  }
  for (let x = -r + 6; x < r - 6; x += 7) box("#c9853f", cx + x, base - 5 - Math.abs((x / 7) % 2), 5, 1);
  let y = base - Math.floor(r * 0.86);
  box("#d79a34", cx - 9, y - 12, 18, 13);
  box("#f6c95a", cx + 3, y - 12, 6, 13);
  box("#8f5a24", cx - 10, y - 13, 20, 2);
  for (const side of [-6, 2]) {
    box("#fff8e6", cx + side, y - 8, 5, 3);
    box("#2a4f8c", cx + side, y - 8, 5, 1); // heavy, half-closed lids
    box("#1b2c4c", cx + side + 2, y - 7, 1, 2);
    box("#7b2a27", cx + side + 1, y - 11, 3, 1);
    box("#7b2a27", cx + side, y - 10, 1, 1);
    box("#7b2a27", cx + side + 4, y - 10, 1, 1);
  }
  box("#7b2a27", cx, y - 5, 1, 3);
  y -= 13;
  for (let i = 0; i < 13; i++) {
    const half = Math.round(8 - i * 0.52);
    box(i % 2 ? "#b87a2a" : "#f0b93c", cx - half, y - (i + 1) * 2, half * 2, 2);
  }
  y -= 26;
  box("#f6c95a", cx - 5, y - 2, 10, 2);
  box("#f0b93c", cx - 1, y - 9, 2, 8);

  // The street, with lamps.
  box("#38505a", 0, ground, w, 1);
  box("#1b2a33", 0, ground + 1, w, h);
  for (let x = 0, i = 0; x < w; x += 9, i++) {
    box("#24363f", x, ground + 2, 8, 3);
    box("#202f38", x - (i % 2) * 4, ground + 6, 8, 3);
  }
  for (let x = 26; x < w; x += 92) {
    if (Math.abs(x - cx) < r) continue;
    glow(box, x + 3, ground - 21, 12, "#a8713a");
    box("#0a131d", x, ground - 20, 1, 20);
    box("#0a131d", x, ground - 21, 4, 1);
    box("#ffe2a0", x + 2, ground - 20, 3, 3);
  }
  return { canvas: city.canvas, tip: { x: cx, y: y - 7 } };
}

function build(w, h) {
  const wide = w + PAD * 2;
  const narrow = w < 220;
  const ground = h - 11;
  const stupa = { x: Math.round(wide * (narrow ? 0.62 : 0.72)), r: narrow ? 23 : 30 };
  const moon = narrow
    ? { x: Math.round(wide * 0.8), y: h - 100, r: 13 }
    : { x: Math.round(wide * 0.84), y: Math.round(h * 0.25), r: 19 };
  const rnd = random(21);
  return {
    w, h, ground, stupa,
    sky: buildSky(wide, h, moon),
    far: buildPeaks(wide, h, [
      { x: 0.02, y: 0.64, slope: 0.7, snow: 16 }, { x: 0.2, y: 0.6, slope: 0.75, snow: 18 },
      { x: 0.42, y: 0.55, slope: 0.8, snow: 24 }, { x: 0.6, y: 0.46, slope: 0.9, snow: 32 },
      { x: 0.8, y: 0.52, slope: 0.8, snow: 26 }, { x: 0.98, y: 0.44, slope: 0.85, snow: 30 },
    ], ["#cfdcd8", "#6f93a4", "#34597a", "#23425f"], 3),
    near: buildPeaks(wide, h, [
      { x: 0.1, y: 0.75, slope: 0.35, snow: -99 }, { x: 0.35, y: 0.72, slope: 0.4, snow: -99 },
      { x: 0.66, y: 0.7, slope: 0.35, snow: -99 }, { x: 0.92, y: 0.68, slope: 0.4, snow: -99 },
    ], ["#1d3f58", "#1d3f58", "#1c3d55", "#152f47"], 5),
    city: buildCity(wide, h, ground, stupa),
    stars: Array.from({ length: Math.round((w * h) / 520) }, () => ({
      x: Math.floor(rnd() * w), y: Math.floor(rnd() * h * 0.58), phase: rnd() * 40, big: rnd() < 0.12,
    })).filter((s) => !(s.x < w * (narrow ? 1 : 0.52) && s.y > h * (narrow ? 0.26 : 0.4))) // keep the words clear
      .filter((s) => Math.hypot(s.x + PAD - moon.x, s.y - moon.y) > moon.r + 5),
  };
}

function paint(ctx, art, tick, look, drop) {
  const { w, h, ground } = art;
  const box = (color, x, y, bw, bh) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), bw, bh);
  };
  const shift = (depth) => Math.round(-PAD + look * depth);
  ctx.drawImage(art.sky, shift(2), 0);
  for (const s of art.stars) {
    const beat = (tick + s.phase) % 40;
    const color = beat < 3 ? "#3f5f86" : beat < 24 ? "#dfe6dc" : "#8fa9bf";
    box(color, s.x, s.y, 1, 1);
    if (s.big && beat > 3) {
      box("#4f7196", s.x - 1, s.y, 1, 1);
      box("#4f7196", s.x + 1, s.y, 1, 1);
      box("#4f7196", s.x, s.y - 1, 1, 1);
      box("#4f7196", s.x, s.y + 1, 1, 1);
    }
  }
  const fall = tick % 130;
  if (fall < 14)
    for (let i = 0; i < 9; i++)
      box(i < 2 ? "#fff8e6" : "#5b7ea3", w * 0.55 - fall * 7 + i * 2, h * 0.08 + fall * 3 - i, 2, 1);

  ctx.drawImage(art.far, shift(5), Math.round(drop * 0.35));
  ctx.drawImage(art.near, shift(8), Math.round(drop * 0.18));
  const slide = shift(13);
  ctx.drawImage(art.city.canvas, slide, 0);

  // Prayer flags swing from the top of the stupa.
  const tip = { x: art.city.tip.x + slide, y: art.city.tip.y };
  for (const [span, sag] of [[-92, 13], [-52, 7], [50, 7], [84, 12]]) {
    const steps = Math.abs(Math.round(span / 5));
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const x = tip.x + span * t;
      const y = tip.y + (ground - 20 - tip.y) * t + Math.sin(t * Math.PI) * sag;
      box("#8fa9bf", x, y, 2, 1);
      box(FLAGS[i % 5], x, y + 1, 3, 3 + (Math.floor(tick / 3 + i) % 3 === 0 ? 1 : 0));
    }
  }

  const x = ((tick * 0.8 + w * 0.2) % (w + 40)) - 20;
  const walker = [...sprites.player.slice(0, 14), ...(Math.floor(tick / 2) % 2
    ? ["....gg..gg....", "...gg....gg...", "..www....www.."]
    : ["....gg..gg....", "....gg..gg....", "...www..www..."])];
  stamp(box, walker, x, ground - 16, COLORS);
}

export default function NightSky() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    let art;
    let tick = 40;
    let look = 0;
    let target = 0;
    let timer = null;

    const draw = () => {
      if (!art) return;
      look += (target - look) * 0.25;
      paint(ctx, art, tick, look, Math.min(60, window.scrollY / 8));
    };
    const fit = new ResizeObserver(() => {
      const scale = canvas.clientWidth < 700 ? 3 : Math.max(4, Math.round(canvas.clientWidth / 400));
      const w = Math.ceil(canvas.clientWidth / scale);
      const h = Math.ceil(canvas.clientHeight / scale);
      if (art?.w === w && art?.h === h) return;
      canvas.width = w;
      canvas.height = h;
      art = build(w, h);
      draw();
    });
    fit.observe(canvas);
    if (prefersStill()) return () => fit.disconnect();

    // Twelve frames a second is plenty for pixel art, and none while it's off screen.
    const seen = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      timer = entry.isIntersecting ? setInterval(() => { tick++; draw(); }, 83) : null;
    });
    seen.observe(canvas);
    const move = (e) => (target = 1 - (e.clientX / window.innerWidth) * 2);
    window.addEventListener("pointermove", move);
    return () => {
      fit.disconnect();
      seen.disconnect();
      clearInterval(timer);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className="night" aria-hidden="true" />;
}
