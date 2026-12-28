import { projects } from "../data/projects";
import { getBest } from "../lib/storage";
import Attract from "./Attract";
import Sprite from "./Sprite";

function RoomScreen({ id }) {
  if (id === "projects")
    return (
      <div className="mini mini-grid">
        {projects.map((p) => <Sprite key={p.title} name={p.icon} />)}
        <b>1-{projects.length}</b>
      </div>
    );
  const [sprite, line] = {
    about: ["player", "Ready!"],
    skills: ["star", "Level up"],
    contact: ["letter", "9..8..7"],
  }[id];
  return (
    <div className="mini">
      <Sprite name={sprite} />
      <b>{line}</b>
    </div>
  );
}

export default function Cabinet({ machine, paused }) {
  const { id, name, label, create, body, trim, ink } = machine;
  const best = create ? getBest(id) : 0;
  return (
    <a
      id={`cab-${id}`}
      className="cab"
      href={`#/${id}`}
      style={{ "--body": body, "--trim": trim, "--ink": ink }}
      aria-label={create ? `Play ${name}` : label}
    >
      <span className="cab-box" aria-hidden="true">
        <span className="marquee">{name}</span>
        <span className="bezel">
          <span className="crt">
            {create ? <Attract machine={machine} paused={paused} /> : <RoomScreen id={id} />}
          </span>
        </span>
        <span className="deck"><i className="knob" /><i className="dot" /><i className="dot" /></span>
        <span className="front">
          <span className="art" />
          <span className="door"><i /><i /></span>
        </span>
        <span className="kick" />
      </span>
      <span className="plate" aria-hidden="true">
        {label ?? "Play"}
        {best > 0 && <small>Your best: {best}</small>}
      </span>
    </a>
  );
}
