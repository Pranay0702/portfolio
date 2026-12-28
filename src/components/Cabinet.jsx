import { getBest } from "../lib/storage";
import Attract from "./Attract";

export default function Cabinet({ machine, paused }) {
  const { id, name, body } = machine;
  const best = getBest(id);
  return (
    <a id={`cab-${id}`} className="cab" href={`#/${id}`} style={{ "--body": body }} aria-label={`Play ${name}`}>
      <span className="cab-box" aria-hidden="true">
        <span className="marquee">{name}</span>
        <span className="bezel"><Attract machine={machine} paused={paused} /></span>
        <span className="deck"><i className="knob" /><i className="dot" /><i className="dot" /></span>
        <span className="front"><i /><i /></span>
      </span>
      <span className="plate" aria-hidden="true">{best > 0 ? `Play (best ${best})` : "Play"}</span>
    </a>
  );
}
