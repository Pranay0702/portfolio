import Section from "./Section";
import { skills } from "../data/skills";

export default function Skills() {
  return (
    <Section id="skills" label="Skills" title="Tools I work with">
      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((group) => (
          <div
            key={group.group}
            className="rounded-3xl border border-brand-100 bg-brand-50/40 p-7"
          >
            <h3 className="font-display text-lg font-bold">{group.group}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-sm font-medium text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}