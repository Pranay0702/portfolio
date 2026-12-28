import { useEffect, useRef } from "react";
import { SCREEN_H, SCREEN_W } from "../games/common";
import { prefersStill, startLoop } from "../lib/loop";
import { silent } from "../lib/sound";
import { getBest } from "../lib/storage";

// Attract mode: the cabinet plays its own game until somebody walks up to it.
export default function Attract({ machine, paused }) {
  const ref = useRef(null);
  const game = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const best = getBest(machine.id);
    const step = () => {
      if (!game.current || game.current.over) game.current = machine.create(silent);
      game.current.step(game.current.bot());
    };
    const draw = () => game.current?.draw(ctx, best);
    if (!game.current) for (let i = 0; i < 700; i++) step();
    document.fonts.load('8px "Press Start 2P"').then(draw, draw);
    draw();
    if (paused || prefersStill()) return;

    let stop = null;
    const seen = new IntersectionObserver(([entry]) => {
      stop?.();
      stop = entry.isIntersecting ? startLoop(step, draw) : null;
    });
    seen.observe(canvas);
    return () => {
      seen.disconnect();
      stop?.();
    };
  }, [machine, paused]);

  return <canvas ref={ref} width={SCREEN_W} height={SCREEN_H} aria-hidden="true" />;
}
