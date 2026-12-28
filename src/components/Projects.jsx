import { useState } from "react";
import { featured, projects, smaller } from "../data/projects";
import { Links, Tags } from "./Bits";
import Sprite from "./Sprite";

const FILTERS = ["All", "Java", "React", ".NET", "Python"];
const total = featured.length + projects.length + smaller.length;

// "Java" should find "Java 21" but not "JavaScript", and ".NET" should find ".NET MAUI".
const uses = (project, tech) =>
  tech === "All" || project.tags.some((t) => t === tech || t.startsWith(`${tech} `));

export default function Projects() {
  const [tech, setTech] = useState("All");
  const show = (list) => list.filter((p) => uses(p, tech));
  const [big, mid, small] = [show(featured), show(projects), show(smaller)];
  const count = big.length + mid.length + small.length;

  return (
    <>
      <div className="filter">
        <div role="group" aria-label="Show projects that use">
          {FILTERS.map((f) => (
            <button key={f} type="button" aria-pressed={f === tech} onClick={() => setTech(f)}>{f}</button>
          ))}
        </div>
        <p role="status">{tech === "All" ? `${total} projects` : `${count} of ${total} use ${tech}`}</p>
      </div>

      {big.map((p) => (
        <article key={p.title} className="feature">
          <div className="monitor"><img src={p.image} alt={p.alt} width="1000" height="625" loading="lazy" /></div>
          <div className="panel">
            <h3>{p.title}</h3>
            <p className="summary">{p.summary}</p>
            <p>{p.description}</p>
            {p.stats.length > 0 && (
              <ul className="stats">
                {p.stats.map((s) => <li key={s}><b>{s.split(" ")[0]}</b>{s.slice(s.indexOf(" "))}</li>)}
              </ul>
            )}
            <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
            <Tags items={p.tags} />
            <Links project={p} />
          </div>
        </article>
      ))}

      {mid.length > 0 && (
        <div className="cards">
          {mid.map((p) => (
            <article key={p.title} className="panel card">
              <div className="card-top"><Sprite name={p.icon} /><h3>{p.title}</h3></div>
              <p>{p.description}</p>
              <Tags items={p.tags} />
              <Links project={p} />
            </article>
          ))}
        </div>
      )}

      {small.length > 0 && (
        <div className="panel">
          <h3>Smaller projects</h3>
          <ul className="smaller">
            {small.map(({ title, description, link }) => (
              <li key={title}>
                <b>{title}</b>
                <span>{description}</span>
                <a href={link.href} target="_blank" rel="noreferrer" aria-label={`${title}: ${link.label}`}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
