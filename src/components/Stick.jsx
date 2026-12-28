import { useEffect, useRef, useState } from "react";
import { onControl, press, release } from "../lib/controls";

const LEAN = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] };

// Drag it with a finger or mouse. It also leans when the keyboard is used.
export default function Stick() {
  const [dir, setDir] = useState(null);
  const active = useRef(null);

  useEffect(
    () =>
      onControl((name, down) => {
        if (name in LEAN) setDir((d) => (down ? name : d === name ? null : d));
      }),
    [],
  );

  function push(next) {
    if (active.current === next) return;
    if (active.current) release(active.current);
    active.current = next;
    if (next) press(next);
  }

  function track(e) {
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    if (Math.hypot(x, y) < 12) push(null);
    else if (Math.abs(x) > Math.abs(y)) push(x < 0 ? "left" : "right");
    else push(y < 0 ? "up" : "down");
  }

  const [x, y] = LEAN[dir] ?? [0, 0];
  return (
    <div
      className="stick"
      aria-hidden="true"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        track(e);
      }}
      onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && track(e)}
      onLostPointerCapture={() => push(null)}
      onContextMenu={(e) => e.preventDefault()}
    >
      <i className="ball" style={{ translate: `${x * 22}px ${y * 22}px` }} />
    </div>
  );
}
