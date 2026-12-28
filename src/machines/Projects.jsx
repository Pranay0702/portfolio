import Sprite from "../components/Sprite";
import { projects } from "../data/projects";
import { useChoice } from "./useChoice";

export default function Projects() {
  const [at, choose] = useChoice(projects.length);
  const project = projects[at];
  return (
    <div className="projects">
      <ol className="levels">
        {projects.map((p, i) => (
          <li key={p.title}>
            <button type="button" aria-pressed={i === at} onClick={() => choose(i)}>
              <Sprite name={p.icon} />
              <span>{p.title}</span>
            </button>
          </li>
        ))}
      </ol>
      <article aria-live="polite">
        <Sprite name={project.icon} className="cover" />
        <div>
          <h2>{project.title}</h2>
          <p>{project.description}</p>
          <ul className="tags">{project.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="go">
            {project.links.map((l) => (
              <a key={l.href} className="btn" href={l.href} target="_blank" rel="noreferrer">
                {l.label === "GitHub" ? "Code on GitHub" : `${l.label} code`}
              </a>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
