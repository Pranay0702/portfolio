import Sprite from "../components/Sprite";
import { facts, questions } from "../data/about";
import { useChoice } from "./useChoice";

export default function About() {
  const [at, choose] = useChoice(questions.length);
  const { answer, link } = questions[at];
  return (
    <div className="about">
      <div className="card">
        <Sprite name="player" className="hero-sprite" />
        <h2>Pranay Shakya</h2>
        <dl>
          {facts.map((f) => (
            <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
      </div>
      <div className="talk">
        <div className="bubble" aria-live="polite">
          <p>{answer}</p>
          {link && <a className="btn" href={link.href}>{link.label}</a>}
        </div>
        <h3>Ask me something</h3>
        <ul className="asks">
          {questions.map((q, i) => (
            <li key={q.ask}>
              <button type="button" aria-pressed={i === at} onClick={() => choose(i)}>{q.ask}</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
