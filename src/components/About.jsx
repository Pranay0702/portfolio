import Section from "./Section";

const facts = [
  { label: "Role", value: "Software Engineer" },
  { label: "Location", value: "Kathmandu, Nepal" },
  { label: "Main stack", value: "MERN, Spring Boot, .NET" },
  { label: "Status", value: "Open to collaborate" },
];

export default function About() {
  return (
    <Section id="about" label="About" title="A bit about me">
      <div className="grid gap-10 md:grid-cols-5">
        <div className="space-y-4 text-lg leading-relaxed text-muted md:col-span-3">
          <p>
            I'm a full-stack developer who started as an intern and grew into a
            full-time engineer. I enjoy building complete products, from the
            database and API to the interface people actually use.
          </p>
          <p>
            Most of my work is with Java and Spring Boot on the backend and
            React on the frontend, and I've also built with .NET and Node.js.
            Right now I'm going deeper into microservices, system design,
            Kotlin Multiplatform and cloud deployment.
          </p>
        </div>

        <dl className="grid gap-4 md:col-span-2">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-2xl border border-brand-100 bg-brand-50/50 px-5 py-4"
            >
              <dt className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                {fact.label}
              </dt>
              <dd className="mt-1 font-medium">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}