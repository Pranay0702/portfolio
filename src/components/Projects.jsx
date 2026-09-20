import Section from "./Section";
import GlowCard from "./GlowCard";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <Section id="projects" label="Projects" title="Things I've built">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <GlowCard key={project.title} className="h-full p-7">
            <h3 className="font-display text-xl font-bold">{project.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-white px-2.5 py-1 text-xs font-medium text-brand-700 ring-1 ring-brand-100"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex gap-4 border-t border-brand-100 pt-4">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          </GlowCard>
        ))}
      </div>
    </Section >
  );
}