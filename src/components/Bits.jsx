import { useState } from "react";

export const Tags = ({ items }) => (
  <ul className="tags">{items.map((t) => <li key={t}>{t}</li>)}</ul>
);

export const Links = ({ project }) => (
  <div className="links">
    {project.links.map((l) => (
      <a key={l.href} href={l.href} target="_blank" rel="noreferrer" aria-label={`${project.title}: ${l.label}`}>
        {l.label}
      </a>
    ))}
  </div>
);

export function CopyEmail({ value }) {
  const [note, setNote] = useState("Copy email");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setNote("Copied");
    } catch {
      setNote(value); // Clipboard blocked: show it so it can be selected.
    }
  };
  return <button type="button" className="btn plain" onClick={copy} aria-live="polite">{note}</button>;
}
