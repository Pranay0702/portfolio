import { useEffect, useRef } from "react";
import { press, release } from "../lib/controls";
import Game from "./Game";
import SoundButton from "./SoundButton";
import Stick from "./Stick";

const KEYS = {
  ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down",
  KeyA: "left", KeyD: "right", KeyW: "up", KeyS: "down", Space: "a", KeyP: "pause",
};

export default function Machine({ machine }) {
  const heading = useRef(null);

  useEffect(() => {
    heading.current.focus();
    const down = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.code === "Escape") {
        window.location.hash = "#/";
        return;
      }
      const key = KEYS[e.code];
      if (!key) return;
      // Before a game starts, Space should still press whichever button has focus.
      if (key === "a" && e.target.closest?.(".over, .leave, .sound")) return;
      e.preventDefault();
      if (!e.repeat) press(key);
    };
    const up = (e) => KEYS[e.code] && release(KEYS[e.code]);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  return (
    <div className="play" style={{ "--body": machine.body }}>
      <div className="play-top">
        <a className="leave" href="#/">Back to portfolio</a>
        <SoundButton />
      </div>
      <main className="big">
        <h1 className="marquee" ref={heading} tabIndex={-1}>{machine.name}</h1>
        <Game machine={machine} />
        <div className="deck">
          <Stick />
          <div className="middle">
            <button type="button" className="pause" onClick={() => press("pause")}>Pause</button>
            <p className="help">{machine.keys}. P to pause, Esc to leave.</p>
          </div>
          <button
            type="button"
            className="fire"
            tabIndex={-1}
            aria-hidden="true"
            onPointerDown={() => press("a")}
            onPointerUp={() => release("a")}
            onPointerLeave={() => release("a")}
            onPointerCancel={() => release("a")}
            onContextMenu={(e) => e.preventDefault()}
          />
        </div>
      </main>
    </div>
  );
}
