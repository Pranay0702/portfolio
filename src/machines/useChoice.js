import { useEffect, useState } from "react";
import { onControl } from "../lib/controls";
import { sfx } from "../lib/sound";

// A list you can click, or step through with left and right on the joystick.
export function useChoice(count) {
  const [index, setIndex] = useState(0);
  useEffect(
    () =>
      onControl((name, down) => {
        const by = { left: -1, right: 1 }[name];
        if (!down || !by) return;
        setIndex((i) => (i + by + count) % count);
        sfx.blip();
      }),
    [count],
  );
  const choose = (i) => {
    setIndex(i);
    sfx.blip();
  };
  return [index, choose];
}
