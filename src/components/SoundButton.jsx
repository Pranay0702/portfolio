import { useState } from "react";
import { isSoundOn, setSoundOn, sfx } from "../lib/sound";

export default function SoundButton() {
  const [on, setOn] = useState(isSoundOn);
  return (
    <button
      type="button"
      className="sound"
      aria-pressed={on}
      onClick={() => {
        setSoundOn(!on);
        setOn(!on);
        sfx.blip();
      }}
    >
      Sound {on ? "on" : "off"}
    </button>
  );
}
