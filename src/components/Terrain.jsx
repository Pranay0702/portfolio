import { useEffect, useRef } from "react";
import { glow, layer, random, shade } from "../lib/pixels";

// What the ground looks like at each depth. above is the colour hanging in from the layer over it.
const KINDS = {
  soil: { above: "#1b2a33", ramp: ["#241a1a", "#1c1517", "#171216"], specks: ["#33241f", "#2b1f1d", "#110d11"] },
  mine: { above: "#171216", ramp: ["#141922", "#10151d", "#0c1017"], specks: ["#1f2733", "#1a212b", "#080b11"] },
  crystal: { above: "#0c1017", ramp: ["#0a1820", "#0a1d25", "#08151c"], specks: ["#10303a", "#0e2730", "#061016"] },
  camp: { above: "#08151c", ramp: ["#170f14", "#1e1215", "#130c12"], specks: ["#2c1a1b", "#24161a", "#0c080c"] },
  arcade: { above: "#130c12", ramp: ["#0b0c15", "#0c0e1a", "#090a12"], specks: ["#141727", "#10131f", "#06070d"] },
};

const ornaments = {
  soil(box, w, h, rnd, side) {
    for (let x = 4; x < w; x += 14 + rnd() * 30) {
      let rx = x;
      for (let y = 6; y < 14 + rnd() * 22; y++) {
        rx += rnd() < 0.4 ? (rnd() < 0.5 ? -1 : 1) : 0;
        box("#3d2b22", rx, y, 1, 1);
      }
    }
    for (let y = 50; y < h - 20; y += 60) {
      const x = side(y) - 6;
      box("#6b3f2c", x, y, 12, 9); // a buried clay pot
      box("#8a5338", x + 8, y, 3, 9);
      box("#6b3f2c", x + 3, y - 3, 6, 3);
      box("#a5663f", x + 2, y - 4, 8, 1);
      box("#4a2b22", x, y + 4, 12, 1);
    }
  },
  mine(box, w, h, rnd, side, edge) {
    for (const x of [edge, w - edge - 5]) {
      box("#3b2a20", x, 0, 5, h);
      box("#523a29", x + 3, 0, 1, h);
      for (let y = 20; y < h; y += 34) box("#2a1d18", x, y, 5, 1);
    }
    box("#4a3426", 0, 9, w, 5);
    box("#654732", 0, 9, w, 1);
    for (let y = 40; y < h; y += 95)
      for (const x of [edge + 2, w - edge - 3]) {
        glow(box, x, y + 5, 20, "#4d3320");
        glow(box, x, y + 5, 11, "#8a5a2c");
        box("#1a1411", x - 3, y, 7, 10);
        box("#ffb454", x - 2, y + 2, 5, 6);
        box("#fff0c4", x - 1, y + 4, 3, 3);
        box("#6b4a30", x - 1, y - 2, 3, 2);
      }
  },
  crystal(box, w, h, rnd, side, edge) {
    const gems = [["#1f7f80", "#46c7b8", "#c6fff0"], ["#2a5f9c", "#5aa3e6", "#d6f0ff"], ["#8a3f5c", "#de7a8f", "#ffe0de"]];
    const cluster = (x, y, up, set) => {
      glow(box, x, y, 18, "#12404a");
      for (let i = -2; i <= 2; i++) {
        const tall = 9 + Math.floor(rnd() * 12) - Math.abs(i) * 3;
        for (let k = 0; k < tall; k++) {
          const half = k > tall - 3 ? tall - k - 1 : 2;
          const cy = up ? y - k : y + k;
          box(set[0], x + i * 5 - half, cy, half + 1, 1);
          box(set[1], x + i * 5, cy, half + 1, 1);
          if (k > 3 && k < tall - 3) box(set[2], x + i * 5, cy, 1, 1);
        }
      }
    };
    for (let x = 10, i = 0; x < w; x += 52 + rnd() * 30, i++) cluster(x, 6, false, gems[i % 3]);
    for (let x = 24, i = 1; x < w; x += 46 + rnd() * 40, i++) cluster(x, h - 1, true, gems[i % 3]);
    for (let y = 60, i = 0; edge > 14 && y < h - 40; y += 58, i++) cluster(i % 2 ? w - edge / 2 : edge / 2, y, true, gems[i % 3]);
  },
  camp(box, w, h, rnd) {
    for (let x = 0; x < w; x += 6 + rnd() * 12) {
      const long = 6 + rnd() * 20;
      for (let k = 0; k < long; k++) {
        const half = Math.ceil((1 - k / long) * 4);
        box("#2a1a1d", x - half, 4 + k, half * 2, 1);
        box("#38221f", x, 4 + k, half, 1);
      }
    }
  },
  arcade(box, w, h) {
    for (let y = h - 34, row = 0; y < h; y += 5 + row, row++)
      for (let x = -8, i = row; x < w; x += 16, i++)
        box(i % 2 ? "#1a2038" : "#101424", x, y, 16, 6 + row);
    box("#2c3560", 0, h - 35, w, 1);
  },
};

function build(kind, w, h, gutter) {
  const { above, ramp, specks } = KINDS[kind];
  const art = layer(w, h);
  const { box } = art;
  const rnd = random(kind.length * 31);
  shade(art, ramp, (x, y) => (y / h) * (ramp.length - 1));
  for (let i = 0; i < (w * h) / 46; i++) {
    const size = 1 + Math.floor(rnd() * 3);
    box(specks[Math.floor(rnd() * 3)], rnd() * w, rnd() * h, size + 1, size);
  }
  // Ornaments keep to the margins, away from the words.
  const edge = Math.max(2, Math.min(gutter - 12, w * 0.12));
  let turn = 0;
  const side = () => (turn++ % 2 ? gutter / 2 : w - gutter / 2);
  ornaments[kind](box, w, h, rnd, side, edge);
  let depth = 5;
  for (let x = 0; x < w; x += 2) {
    depth = Math.max(2, Math.min(10, depth + Math.floor(rnd() * 5) - 2));
    box(above, x, 0, 2, depth);
  }
  return art.canvas;
}

export default function Terrain({ kind }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const fit = new ResizeObserver(() => {
      const scale = canvas.clientWidth < 700 ? 3 : 4;
      const w = Math.ceil(canvas.clientWidth / scale);
      const h = Math.ceil(canvas.clientHeight / scale);
      if (canvas.width === w && canvas.height === h) return;
      canvas.width = w;
      canvas.height = h;
      const words = canvas.parentElement.querySelector(".wrap").getBoundingClientRect();
      canvas.getContext("2d").drawImage(build(kind, w, h, (canvas.clientWidth - words.right) / scale), 0, 0);
    });
    fit.observe(canvas);
    return () => fit.disconnect();
  }, [kind]);
  return <canvas ref={ref} className="terrain" aria-hidden="true" />;
}
