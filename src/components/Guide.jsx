import { useEffect, useState } from "react";
import Sprite from "./Sprite";

// The menu. On wide screens it's a ladder, and the player climbs down as you scroll.
export default function Guide({ sections }) {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sections.forEach((s) => seen.observe(document.getElementById(s.id)));
    return () => seen.disconnect();
  }, [sections]);

  const at = sections.findIndex((s) => s.id === active);
  return (
    <nav className="guide" aria-label="Main">
      <ol>
        {sections.map((s) => (
          <li key={s.id}>
            <a href={`#${s.id}`} aria-current={s.id === active ? "location" : undefined}>{s.label}</a>
          </li>
        ))}
        <li className="climber" style={{ "--at": at }} aria-hidden="true"><Sprite name="player" /></li>
      </ol>
      {/* Goes to the form, not mailto:, which does nothing for people without an email app. */}
      <a
        className="btn hire"
        href="#contact"
        onClick={() => {
          // Wait for the jump: following a # link clears the focus.
          setTimeout(() => document.getElementById("c-name").focus({ preventScroll: true }));
        }}
      >
        Message me
      </a>
    </nav>
  );
}
