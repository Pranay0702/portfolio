const stack = ["Java", "Spring Boot", "React", "Node.js", "PostgreSQL", "MongoDB"];

const focus = [
  "Spring Boot microservices",
  "TypeScript & system design",
  "Kotlin Multiplatform",
  "Cloud deployment (AWS / Railway)",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft green glow in the background */}
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-brand-100 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-brand-50 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        {/* Left: text */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-medium text-brand-700">
            <span className="h-2 w-2 rounded-full bg-brand-500" />
            Open to collaborate
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            Hi, I'm Pranay.
            <br />
            I build <span className="text-brand-500">full-stack</span> apps.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
            Software engineer from Kathmandu, Nepal. I work with Java, Spring
            Boot and the MERN stack to turn ideas into clean, reliable products.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-brand-500 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-600"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-brand-200 bg-white px-7 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand-400 hover:text-brand-600"
            >
              Contact me
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            {stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Right: focus card */}
        <div className="rounded-3xl border border-brand-100 bg-white p-8 shadow-xl shadow-brand-100/50">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
            Currently focused on
          </p>
          <ul className="mt-5 space-y-4">
            {focus.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand-400" />
                <span className="text-sm font-medium">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl bg-brand-50 p-4 text-sm text-brand-700">
            📍 Kathmandu, Nepal
          </div>
        </div>
      </div>
    </section>
  );
}