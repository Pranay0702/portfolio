import { useEffect, useRef, useState } from "react";
import { SCREEN_H, SCREEN_W } from "../games/common";
import { onControl } from "../lib/controls";
import { prefersStill, startLoop } from "../lib/loop";
import { sfx, silent } from "../lib/sound";
import { getBest, setBest } from "../lib/storage";

const freshKeys = () => ({ held: {}, hit: {} });

export default function Game({ machine }) {
  const { id, create, goal } = machine;
  const canvas = useRef(null);
  const game = useRef(null);
  const keys = useRef(freshKeys());
  const endedAt = useRef(-Infinity);
  const [status, setStatus] = useState("ready"); // ready | playing | paused | over
  const [result, setResult] = useState({ score: 0, record: false });

  function start() {
    // Whoever is still mashing the button at game over shouldn't skip their score.
    if (performance.now() - endedAt.current < 600) return;
    game.current = create(sfx);
    keys.current = freshKeys();
    sfx.coin();
    setStatus("playing");
  }

  useEffect(() => {
    const ctx = canvas.current.getContext("2d");
    const best = getBest(id);
    const draw = () => game.current.draw(ctx, best);

    if (status === "ready") {
      const demo = () => {
        if (!game.current || game.current.over) game.current = create(silent);
        game.current.step(game.current.bot());
      };
      for (let i = 0; i < 300; i++) demo();
      draw();
      return prefersStill() ? undefined : startLoop(demo, draw);
    }
    if (status !== "playing") return;

    let ended = false;
    return startLoop(() => {
      if (ended) return;
      game.current.step(keys.current);
      keys.current.hit = {};
      if (!game.current.over) return;
      ended = true;
      endedAt.current = performance.now();
      const { score } = game.current;
      if (score > best) setBest(id, score);
      setResult({ score, record: score > best });
      setStatus("over");
    }, draw);
  }, [status, id, create]);

  useEffect(() =>
    onControl((name, down) => {
      if (status === "playing") {
        if (name === "pause") {
          if (down) setStatus("paused");
          return;
        }
        keys.current.held[name] = down;
        if (down) keys.current.hit[name] = true;
      } else if (down && status === "paused" && (name === "pause" || name === "a")) {
        keys.current = freshKeys();
        setStatus("playing");
      } else if (down && name === "a") start();
    }),
  );

  useEffect(() => {
    const pause = () => setStatus((s) => (s === "playing" ? "paused" : s));
    const hidden = () => document.hidden && pause();
    window.addEventListener("blur", pause);
    document.addEventListener("visibilitychange", hidden);
    return () => {
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", hidden);
    };
  }, []);

  return (
    <div className="bezel">
      <div className="fit">
        <div className="crt">
          <canvas ref={canvas} width={SCREEN_W} height={SCREEN_H} role="img" aria-label={`${machine.name} game screen`} />
          {status !== "playing" && (
            <div className="over" role="status">
              {status === "ready" && <><h2>Ready?</h2><p>{goal}</p></>}
              {status === "paused" && <h2>Paused</h2>}
              {status === "over" && (
                <>
                  <h2>Game over</h2>
                  <p>You scored {result.score}.{result.record && " That's a new best!"}</p>
                </>
              )}
              <button
                type="button"
                className="btn"
                onClick={() => {
                  if (status !== "paused") return start();
                  keys.current = freshKeys();
                  setStatus("playing");
                }}
              >
                {{ ready: "Start game", paused: "Keep playing", over: "Play again" }[status]}
              </button>
              {status === "over" && <a href="#/about">Get to know me instead</a>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
