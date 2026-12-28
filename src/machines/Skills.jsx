import { skills } from "../data/skills";

export default function Skills() {
  return (
    <div className="skills">
      {skills.map((g) => (
        <section key={g.group}>
          <h2>{g.group}</h2>
          <ul>{g.items.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
      ))}
    </div>
  );
}
