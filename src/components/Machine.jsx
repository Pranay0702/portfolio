import { useEffect, useRef } from "react";
import { rooms } from "../data/machines";
import { onControl, press, release } from "../lib/controls";
import About from "../machines/About";
import Contact from "../machines/Contact";
import Game from "../machines/Game";
import Projects from "../machines/Projects";
import Skills from "../machines/Skills";
import SoundButton from "./SoundButton";
import Stick from "./Stick";
import Stripes from "./Stripes";

const SCREENS = { about: About, projects: Projects, skills: Skills, contact: Contact };
const GAME_KEYS = {
  ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down",
  KeyA: "left", KeyD: "right", KeyW: "up", KeyS: "down", Space: "a", KeyP: "pause",
};
const ROOM_KEYS = { ArrowLeft: "left", ArrowRight: "right" };

export default function Machine({ machine }) {
  const { id, name, label, create, body, trim, ink } = machine;
  const isGame = Boolean(create);
  const screen = useRef(null);
  const heading = useRef(null);

  useEffect(() => {
    heading.current.focus();
    const map = isGame ? GAME_KEYS : ROOM_KEYS;
    const down = (e) => {
      const typing = e.target.closest?.("input, textarea");
      if (e.ctrlKey || e.metaKey || e.altKey || typing) return;
      if (e.code === "Escape") {
        window.location.hash = "#/";
        return;
      }
      const key = map[e.code];
      if (!key) return;
      // Before a game starts, Space should still press whichever button has focus.
      if (key === "a" && e.target.closest?.(".over, .leave, .sound")) return;
      e.preventDefault();
      if (!e.repeat) press(key);
    };
    const up = (e) => map[e.code] && release(map[e.code]);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [isGame]);

  // On the other machines, pushing the joystick up or down scrolls the screen.
  useEffect(() => {
    if (isGame) return;
    return onControl((key, isDown) => {
      const by = { up: -160, down: 160 }[key];
      if (isDown && by) screen.current.scrollBy({ top: by, behavior: "smooth" });
    });
  }, [isGame]);

  const Screen = SCREENS[id];
  const at = rooms.indexOf(machine);
  const next = rooms[(at + 1) % rooms.length];

  return (
    <div
      className={`play ${isGame ? "is-game teal" : "is-room gold"}`}
      style={{ "--body": body, "--trim": trim, "--ink": ink }}
    >
      <Stripes colors={isGame ? undefined : ["#0d5c5a", "#ffeccb", "#e8452f", "#4a2459"]} />
      <div className="play-top">
        <a className="leave" href="#/">Back to the arcade</a>
        <SoundButton />
      </div>
      <main className="big">
        <h1 className="marquee" ref={heading} tabIndex={-1}>
          {name}
          {label && <span className="sr"> - {label}</span>}
        </h1>
        {isGame ? (
          <Game machine={machine} />
        ) : (
          <div className="bezel">
            {/* Focusable so it can be scrolled from the keyboard. */}
            <div className="crt read" ref={screen} tabIndex={0} role="region" aria-label={label}>
              <Screen />
            </div>
          </div>
        )}
        <div className="deck">
          <Stick />
          {isGame ? (
            <div className="middle">
              <button type="button" className="pause" onClick={() => press("pause")}>Pause</button>
              <p className="help">{machine.keys}. P to pause, Esc to leave.</p>
            </div>
          ) : (
            <a className="btn next" href={`#/${next.id}`}>Next: {next.label}</a>
          )}
          {isGame && (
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
          )}
        </div>
      </main>
    </div>
  );
}
