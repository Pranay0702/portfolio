const STEP = 1000 / 60;

// Fixed 60 steps a second, whatever the refresh rate of the screen.
export function startLoop(step, draw) {
  let raf;
  let last = performance.now();
  let acc = 0;
  const frame = (now) => {
    acc += Math.max(0, Math.min(now - last, 100));
    last = now;
    while (acc >= STEP) {
      acc -= STEP;
      step();
    }
    draw();
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}

export const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
